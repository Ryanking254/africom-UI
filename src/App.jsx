import PageLoader        from './components/PageLoader'
import Navbar            from './components/Navbar'
import Hero              from './components/Hero'
import LogosMarquee      from './components/LogosMarquee'
import SectionTransition from './components/SectionTransition'
import Services          from './components/Services'
import WhyUs             from './components/WhyUs'
import Stats             from './components/Stats'
import Testimonials      from './components/Testimonials'
import { Contact, Footer } from './components/CtaContactFooter'

const CREAM  = '#F5F0E8'
const BLUE   = '#1B8FE7'
const BLUE2  = '#0057C8'
const DARK   = '#0B1120'

export default function App() {
  return (
    <>
      <PageLoader />
      <div className="min-h-screen overflow-x-hidden">
        <Navbar />
        <Hero />
        <LogosMarquee />

        {/* cream → blue */}
        <SectionTransition from={CREAM} to={BLUE} height={120} />

        <Services />

        {/* 1. Services → next: lighter, more white, not too blue */}
        <SectionTransition from={BLUE2} to="#e8f3fd" height={140} />

        <WhyUs />

        <SectionTransition from={CREAM} to={BLUE2} height={100} />

        <Stats />

        <SectionTransition from={BLUE2} to={CREAM} height={100} />

        <Testimonials />

        <SectionTransition from={CREAM} to="#f0f4f8" height={80} />

        <Contact />

        <Footer />
      </div>
    </>
  )
}
