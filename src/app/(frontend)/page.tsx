import type { Metadata } from 'next'
import { HeroSection } from '@/components/HeroSection'
import { ServiceCards } from '@/components/ServiceCards'
import { AboutSection } from '@/components/AboutSection'
import { CareLevels } from '@/components/CareLevels'
import { StatsSection } from '@/components/StatsSection'
import { CaregiversSection } from '@/components/CaregiversSection'
import { ReviewsSection } from '@/components/ReviewsSection'
import { BlogSection } from '@/components/BlogSection'
import { CtaSection } from '@/components/CtaSection'
import { ConnectSection } from '@/components/ConnectSection'

export const metadata: Metadata = {
  title: 'Home - OnTimeCare',
  description: 'Professional home care services for seniors and elderly loved ones.',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServiceCards />
      <AboutSection />
      <CareLevels />
      <ConnectSection />
      <StatsSection />
      <CaregiversSection />
      <ReviewsSection />
      <BlogSection />
      <CtaSection />
    </>
  )
}
