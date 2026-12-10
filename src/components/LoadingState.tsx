interface LoadingStateProps {
  message: string
}

function LoadingState({ message }: LoadingStateProps) {
  return (
    <div role="status" aria-live="polite" className="flex min-h-[45vh] flex-col items-center justify-center gap-4 text-zinc-300">
      <span
        aria-hidden="true"
        className="h-10 w-10 animate-spin rounded-full border-4 border-zinc-700 border-t-red-500 motion-reduce:animate-none"
      />
      <span>{message}</span>
    </div>
  )
}

export default LoadingState
