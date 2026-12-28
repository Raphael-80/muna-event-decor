import { Link } from 'react-router-dom'
import Button from '../components/common/Button'
import SeatingPlan from '../components/common/SeatingPlan'
import { site } from '../config/site'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFoundPage() {
  usePageMeta({ title: `Page not found | ${site.name}`, description: site.description, noindex: true })

  return (
    <section className="shell grid min-h-svh items-center gap-10 pt-32 pb-20 lg:grid-cols-2">
      <div className="order-2 lg:order-1">
        <h1 className="max-w-[9ch] text-hero">This seat isn’t on the plan.</h1>
        <p className="mt-6 max-w-[40ch] text-obsidian/80">
          The page may have moved, or the address may have a typing error.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
          <Button to="/">Go to the homepage</Button>
          <Link to="/portfolio" className="line-link">View the portfolio</Link>
        </div>
      </div>
      <SeatingPlan className="order-1 mx-auto w-[min(78vw,34rem)] max-w-full text-bronze lg:order-2" />
    </section>
  )
}
