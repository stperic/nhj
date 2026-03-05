import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'mf0v6rsq',
    dataset: 'production',
  },
  typegen: {
    path: './src/**/*.{ts,tsx}',
    generates: './src/types/sanity.types.ts',
    overloadClientMethods: true,
  },
})
