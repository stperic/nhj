import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { readFile, writeFile, readdir, stat } from 'fs/promises'
import { join, resolve, relative } from 'path'

const REPO_ROOT = process.cwd()

// Directories that can be accessed by the chat (outside core app logic)
const ALLOWED_DIRS = ['public', 'messages', 'scripts', 'e2e', '.claude']
const BLOCKED_DIRS = ['node_modules', '.git', '.next', '.env']

function isPathAllowed(filePath: string): boolean {
  const resolved = resolve(REPO_ROOT, filePath)
  const rel = relative(REPO_ROOT, resolved)

  // Block paths outside repo
  if (rel.startsWith('..')) return false

  // Block sensitive directories
  if (BLOCKED_DIRS.some((d) => rel.startsWith(d))) return false

  // Block .env files anywhere
  if (rel.includes('.env')) return false

  return true
}

function isWriteAllowed(filePath: string): boolean {
  if (!isPathAllowed(filePath)) return false

  const resolved = resolve(REPO_ROOT, filePath)
  const rel = relative(REPO_ROOT, resolved)

  // Only allow writes to specific directories (outside core src/app logic)
  // Users can write to: public, messages, scripts, e2e, .claude, and root config files
  const coreProtected = ['src/app', 'src/components', 'src/lib', 'src/sanity', 'src/i18n', 'src/types']
  if (coreProtected.some((d) => rel.startsWith(d))) return false

  return true
}

const tools: Anthropic.Tool[] = [
  {
    name: 'read_file',
    description:
      'Read the contents of a file from the repository. Use this to inspect code, config files, messages, scripts, etc.',
    input_schema: {
      type: 'object' as const,
      properties: {
        path: {
          type: 'string',
          description: 'Relative path from the repository root (e.g. "messages/en.json", "public/images/")',
        },
      },
      required: ['path'],
    },
  },
  {
    name: 'write_file',
    description:
      'Write content to a file. Only allowed in non-core directories (public, messages, scripts, e2e, .claude, root config). Cannot modify src/app, src/components, src/lib, src/sanity, src/i18n, or src/types.',
    input_schema: {
      type: 'object' as const,
      properties: {
        path: {
          type: 'string',
          description: 'Relative path from the repository root',
        },
        content: {
          type: 'string',
          description: 'The content to write to the file',
        },
      },
      required: ['path', 'content'],
    },
  },
  {
    name: 'list_files',
    description:
      'List files and directories at a given path in the repository.',
    input_schema: {
      type: 'object' as const,
      properties: {
        path: {
          type: 'string',
          description: 'Relative directory path from the repo root (e.g. "src", "public/images")',
        },
      },
      required: ['path'],
    },
  },
  {
    name: 'get_project_structure',
    description:
      'Get an overview of the project directory structure. Use this at the start to understand the repo layout.',
    input_schema: {
      type: 'object' as const,
      properties: {},
    },
  },
]

async function listDirRecursive(dirPath: string, depth = 0, maxDepth = 2): Promise<string[]> {
  if (depth > maxDepth) return []
  const entries: string[] = []

  try {
    const items = await readdir(dirPath)
    for (const item of items) {
      if (BLOCKED_DIRS.includes(item)) continue
      const fullPath = join(dirPath, item)
      const rel = relative(REPO_ROOT, fullPath)
      const s = await stat(fullPath).catch(() => null)
      if (!s) continue

      if (s.isDirectory()) {
        entries.push(`${rel}/`)
        const sub = await listDirRecursive(fullPath, depth + 1, maxDepth)
        entries.push(...sub)
      } else {
        entries.push(rel)
      }
    }
  } catch {
    // ignore errors
  }

  return entries
}

async function handleToolCall(
  name: string,
  input: Record<string, string>
): Promise<string> {
  switch (name) {
    case 'read_file': {
      const { path } = input
      if (!isPathAllowed(path)) {
        return `Error: Access denied for path "${path}". Cannot read sensitive or blocked files.`
      }
      try {
        const content = await readFile(join(REPO_ROOT, path), 'utf-8')
        return content.length > 50000
          ? content.slice(0, 50000) + '\n\n[Truncated - file too large]'
          : content
      } catch {
        return `Error: Could not read file "${path}". File may not exist.`
      }
    }

    case 'write_file': {
      const { path, content } = input
      if (!isWriteAllowed(path)) {
        return `Error: Write access denied for "${path}". Can only write to non-core directories (${ALLOWED_DIRS.join(', ')}).`
      }
      try {
        await writeFile(join(REPO_ROOT, path), content, 'utf-8')
        return `Successfully wrote ${content.length} bytes to "${path}".`
      } catch (err) {
        return `Error writing file: ${err instanceof Error ? err.message : 'Unknown error'}`
      }
    }

    case 'list_files': {
      const { path } = input
      if (!isPathAllowed(path)) {
        return `Error: Access denied for path "${path}".`
      }
      try {
        const items = await readdir(join(REPO_ROOT, path))
        const filtered = items.filter((item) => !BLOCKED_DIRS.includes(item))
        const result: string[] = []
        for (const item of filtered) {
          const fullPath = join(REPO_ROOT, path, item)
          const s = await stat(fullPath).catch(() => null)
          result.push(s?.isDirectory() ? `${item}/` : item)
        }
        return result.join('\n') || 'Empty directory'
      } catch {
        return `Error: Could not list directory "${path}".`
      }
    }

    case 'get_project_structure': {
      const entries = await listDirRecursive(REPO_ROOT, 0, 1)
      return entries.join('\n')
    }

    default:
      return `Unknown tool: ${name}`
  }
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: 'Chat is not configured. ANTHROPIC_API_KEY is missing.' },
      { status: 500 }
    )
  }

  try {
    const { messages } = await req.json()

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: 'Messages array is required.' },
        { status: 400 }
      )
    }

    const client = new Anthropic({ apiKey })

    const systemPrompt = `You are a helpful assistant for the North Hatley Jazz Festival website repository. You can read files, list directories, and write to non-core files in this Next.js project.

You have access to tools that let you interact with the repository:
- read_file: Read any file (except .env files and node_modules)
- write_file: Write to files OUTSIDE the core src/ directories (public, messages, scripts, e2e, .claude, root configs)
- list_files: List directory contents
- get_project_structure: See the repo layout

IMPORTANT RULES:
- You CANNOT modify core application code in src/app, src/components, src/lib, src/sanity, src/i18n, or src/types
- You CAN modify: messages/ (translations), public/ (static assets), scripts/, e2e/ (tests), .claude/ (skills), and root config files
- You CAN read any file to answer questions about the codebase
- Be helpful and concise in your responses
- When asked about MCP payloads or configuration, inspect the .claude/ directory and relevant config files`

    let anthropicMessages: Anthropic.MessageParam[] = messages.map(
      (m: { role: string; content: string }) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })
    )

    // Agentic loop: keep calling Claude until we get a final text response
    let finalText = ''
    const maxIterations = 10
    let iteration = 0

    while (iteration < maxIterations) {
      iteration++

      const response = await client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4096,
        system: systemPrompt,
        tools,
        messages: anthropicMessages,
      })

      // Check if there are tool uses
      const toolUseBlocks = response.content.filter(
        (b): b is Anthropic.ContentBlock & { type: 'tool_use' } =>
          b.type === 'tool_use'
      )
      const textBlocks = response.content.filter(
        (b): b is Anthropic.TextBlock => b.type === 'text'
      )

      if (toolUseBlocks.length === 0) {
        // No tool calls - return text
        finalText = textBlocks.map((b) => b.text).join('\n')
        break
      }

      // Process tool calls
      const toolResults: Anthropic.ToolResultBlockParam[] = []
      for (const toolUse of toolUseBlocks) {
        const result = await handleToolCall(
          toolUse.name,
          toolUse.input as Record<string, string>
        )
        toolResults.push({
          type: 'tool_result',
          tool_use_id: toolUse.id,
          content: result,
        })
      }

      // Add assistant response and tool results to messages
      anthropicMessages = [
        ...anthropicMessages,
        { role: 'assistant', content: response.content },
        { role: 'user', content: toolResults },
      ]

      // If stop reason is end_turn and there was text, we're done
      if (response.stop_reason === 'end_turn' && textBlocks.length > 0) {
        finalText = textBlocks.map((b) => b.text).join('\n')
        break
      }
    }

    return NextResponse.json({ content: finalText })
  } catch (err) {
    console.error('Chat API error:', err)
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : 'An unexpected error occurred.',
      },
      { status: 500 }
    )
  }
}
