import Wordmark from './Wordmark'

export default function PageLoading() {
  return (
    <div role="status" className="grid min-h-svh place-items-center">
      <Wordmark />
      <span className="sr-only">Loading</span>
    </div>
  )
}
