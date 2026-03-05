export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-navy-200 border-t-gold-500" />
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  )
}
