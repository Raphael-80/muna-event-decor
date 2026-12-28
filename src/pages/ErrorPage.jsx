import Button from '../components/common/Button'

/** Shown if a page fails to load, usually because the connection dropped. */
export default function ErrorPage() {
  return (
    <section className="shell grid min-h-svh content-center py-32">
      <h1 className="text-title">This page didn’t load.</h1>
      <p className="mt-5 max-w-[42ch] text-obsidian/80">Check your internet connection, then try again.</p>
      <div className="mt-8">
        <Button onClick={() => window.location.reload()}>Try again</Button>
      </div>
    </section>
  )
}
