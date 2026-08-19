import { useEffect } from 'react'
import Navbar from '../components/landing/Navbar'
import Hero from '../components/landing/Hero'
import ProblemSection from '../components/landing/ProblemSection'
import JourneyTimeline from '../components/landing/JourneyTimeline'
import ValueProps from '../components/landing/ValueProps'
import ProductPreview from '../components/landing/ProductPreview'
import ModelSection from '../components/landing/ModelSection'
import ProjectsSection from '../components/landing/ProjectsSection'
import FinalCTA from '../components/landing/FinalCTA'
import Footer from '../components/landing/Footer'
import { useJourney } from '../lib/journeyStore'

export default function Landing() {
  const { reset } = useJourney()

  // العودة إلى الصفحة التعريفية تعني بداية عرض جديد.
  useEffect(() => {
    reset()
  }, [reset])

  return (
    <div className="min-h-screen bg-warm">
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <JourneyTimeline />
        <ValueProps />
        <ProductPreview />
        <ModelSection />
        <ProjectsSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
