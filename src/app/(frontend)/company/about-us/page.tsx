import Image from 'next/image'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { CtaSection } from '@/components/CtaSection'

const values = [
  {
    title: 'Compassion First',
    description:
      'We believe in treating every client with the dignity and respect they deserve.',
  },
  {
    title: 'Quality Care',
    description:
      'Our caregivers undergo rigorous training to provide the highest standard of service.',
  },
  {
    title: 'Personalized Approach',
    description:
      'Every care plan is tailored to the unique needs of each individual.',
  },
  {
    title: 'Family Partnership',
    description:
      'We work closely with families to ensure the best outcomes for their loved ones.',
  },
]

export default function AboutUsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-20">
        <div className="relative h-[50vh] min-h-[400px] bg-brand">
          <Image
            src="/images/about-hero.jpg"
            alt="About OnTimeCare"
            fill
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight">
                About OnTimeCare
              </h1>
              <p className="mt-4 text-lg text-white/85 font-sans max-w-2xl mx-auto">
                Quality Care, Right On Time
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-foreground text-balance">
                Our Story
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed font-sans">
                OnTimeCare was founded on a simple belief: everyone deserves
                compassionate, high-quality care in the comfort of their own
                home. For over 45 years, we&apos;ve been delivering on that
                promise, one family at a time.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed font-sans">
                What started as a small local service has grown into a trusted
                name in home care, serving communities across the nation. Our
                success comes from our commitment to our core values and our
                dedicated team of caregivers who bring warmth and expertise to
                every interaction.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed font-sans">
                Today, we continue to innovate with technology like OnTime
                Connect while never losing sight of what matters most: the human
                connection between caregiver and client.
              </p>
            </div>
            <div className="relative">
              <Image
                src="/images/about-story.jpg"
                alt="OnTimeCare team"
                width={600}
                height={500}
                className="rounded-2xl w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-secondary/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-foreground">
              Our Values
            </h2>
            <p className="mt-4 text-muted-foreground font-sans">
              These principles guide everything we do at OnTimeCare.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-card border border-border rounded-2xl p-6 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-brand/10 flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5 text-brand" />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-foreground">
                    {value.title}
                  </h3>
                  <p className="mt-1 text-muted-foreground font-sans text-sm">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-brand text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-serif">45+</div>
              <p className="mt-2 text-white/70 font-sans text-sm">
                Years of Service
              </p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-serif">20,000+</div>
              <p className="mt-2 text-white/70 font-sans text-sm">
                Clients Served
              </p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-serif">450+</div>
              <p className="mt-2 text-white/70 font-sans text-sm">
                Communities
              </p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-serif">4.8</div>
              <p className="mt-2 text-white/70 font-sans text-sm">
                Average Rating
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
