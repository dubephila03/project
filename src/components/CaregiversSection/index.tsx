import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'

const caregivers = [
  { name: 'Sarah Johnson', location: 'Chicago, IL' },
  { name: 'Maria Garcia', location: 'Phoenix, AZ' },
  { name: 'James Wilson', location: 'Dallas, TX' },
  { name: 'Emily Chen', location: 'Seattle, WA' },
  { name: 'Michael Brown', location: 'Atlanta, GA' },
]

export function CaregiversSection() {
  return (
    <section id="caregivers" className="py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl md:text-4xl font-serif tracking-tight text-foreground">
            Meet Some of Our Expert Caregivers
          </h2>
          <p className="mt-4 text-muted-foreground font-sans leading-relaxed">
            At OnTimeCare, we&apos;re all about building strong relationships
            and genuine connections. We work to match every client with the
            perfect caregiver.
          </p>
          <Link
            href="/caregivers/about"
            className="mt-4 inline-flex items-center gap-1 text-sm text-brand font-semibold hover:underline"
          >
            About Our Caregivers <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {caregivers.map((cg) => (
            <div
              key={cg.name}
              className="bg-card border border-border rounded-2xl p-6 text-center hover:shadow-md transition-shadow duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-brand/10 mx-auto mb-4 flex items-center justify-center">
                <span className="text-brand font-serif text-xl">
                  {cg.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
              </div>
              <h3 className="font-sans font-semibold text-sm text-foreground">
                {cg.name}
              </h3>
              <div className="flex items-center justify-center gap-1 mt-1 text-xs text-muted-foreground">
                <MapPin className="w-3 h-3" />
                {cg.location}
              </div>
              <span className="text-xs text-brand font-medium mt-2 inline-block">
                Caregiver
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
