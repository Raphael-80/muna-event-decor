import EnquiryBanner from '../components/common/EnquiryBanner'
import CreativeProcess from '../components/home/CreativeProcess'
import FeaturedProjects from '../components/home/FeaturedProjects'
import Hero from '../components/home/Hero'
import Introduction from '../components/home/Introduction'
import ServicesIndex from '../components/home/ServicesIndex'
import Testimonials from '../components/home/Testimonials'
import { seo } from '../config/seo'
import { usePageMeta } from '../hooks/usePageMeta'

export default function HomePage() {
  usePageMeta(seo['/'])

  return (
    <>
      <Hero />
      <Introduction />
      <ServicesIndex />
      <FeaturedProjects />
      <CreativeProcess />
      <Testimonials />
      <EnquiryBanner />
    </>
  )
}
