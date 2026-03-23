import Image from 'next/image'
import Link from 'next/link'
import { MapPin, ArrowRight, Award, Heart, Users } from 'lucide-react'
import { CtaSection } from '@/components/CtaSection'

const caregivers = [
  { name: 'Sarah Johnson', location: 'Chicago, IL', years: 8 },
  { name: 'Maria Garcia', location: 'Phoenix, AZ', years: 5 },
  { name: 'James Wilson', location: 'Dallas, TX', years: 12 },
  { name: 'Emily Chen', location: 'Seattle, WA', years: 6 },
  { name: 'Michael Brown', location: 'Atlanta, GA', years: 10 },
  { name: 'Lisa Thompson', location: 'Denver, CO', years: 7 },
  { name: 'David Martinez', location: 'Miami, FL', years: 9 },
  { name: 'Jennifer Lee', location: 'Boston, MA', years: 4 },
]

const features = [
  {
    icon: Award,
    title: 'Rigorous Training',
    description:
      'All caregivers complete comprehensive training programs and ongoing education.',
  },
  {
    icon: Heart,
    title: 'Compassionate Care',
    description:
      'We hire for heart first, then provide the skills through training.',
  },
  {
    icon: Users,
    title: 'Perfect Matching',
    description:
      'We carefully match caregivers with clients based on needs and personality.',
  },
]

export default function CaregiversPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-20">
        <div className="relative h-[50vh] min-h-[400px] bg-brand">
          <Image
            src="/images/caregivers-hero.jpg"
            alt="Our caregivers"
            fill
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight">
                Our Caregivers
              </h1>
              <p className="mt-4 text-lg text-white/85 font-sans max-w-2xl mx-auto">
                Compassionate, trained professionals dedicated to providing
                exceptional care
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-secondary/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-card border border-border rounded-2xl p-6 text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-brand/10 flex items-center justify-center mx-auto mb-4">
                  <feature.icon
                    className="w-7 h-7 text-brand"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="text-lg font-serif text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-muted-foreground font-sans text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Caregivers Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-foreground">
              Meet Our Team
            </h2>
            <p className="mt-4 text-muted-foreground font-sans">
              Our caregivers are the heart of OnTimeCare. Each one brings
              compassion, skill, and dedication to every interaction.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {caregivers.map((cg) => (
              <div
                key={cg.name}
                className="bg-card border border-border rounded-2xl p-6 text-center hover:shadow-md transition-shadow"
              >
                <div className="w-20 h-20 rounded-full bg-brand/10 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-brand font-serif text-2xl">
                    {cg.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </span>
                </div>
                <h3 className="font-sans font-semibold text-foreground">
                  {cg.name}
                </h3>
                <div className="flex items-center justify-center gap-1 mt-1 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  {cg.location}
                </div>
                <p className="text-xs text-brand font-medium mt-2">
                  {cg.years} years experience
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/careers"
              className="inline-flex items-center gap-2 text-brand font-semibold hover:underline"
            >
              Join Our Team <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
