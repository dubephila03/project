import Link from 'next/link'
import Image from 'next/image'
import * as LucideIcons from 'lucide-react'
import { ArrowRight } from 'lucide-react'
import { CtaSection } from '@/components/CtaSection'

const services = [
  {
    slug: 'personal-care',
    title: 'Personal Care',
    description: 'Assistance with activities of daily living including bathing, dressing, grooming, and toileting.',
    icon: 'Heart',
  },
  {
    slug: 'companionship-care',
    title: 'Companionship Care',
    description: 'Meaningful social engagement and support to combat isolation and improve overall wellness.',
    icon: 'Users',
  },
  {
    slug: 'wellness-care',
    title: 'Wellness Care',
    description: 'Support with meals, medication reminders, transportation, and general health management.',
    icon: 'ActivitySquare',
  },
  {
    slug: 'respite-care',
    title: 'Respite Care',
    description: 'Temporary care relief for primary caregivers, providing support and peace of mind.',
    icon: 'Smile',
  },
  {
    slug: 'specialized-care',
    title: 'Specialized Care',
    description: 'Expert care for specific medical conditions, Alzheimer\'s, Parkinson\'s, and post-surgical recovery.',
    icon: 'Stethoscope',
  },
  {
    slug: 'transition-care',
    title: 'Transition Care',
    description: 'Comprehensive support following hospital discharge or major life changes.',
    icon: 'TrendingUp',
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-20">
        <div className="relative h-[50vh] min-h-[400px] bg-brand">
          <Image
            src="/images/services-hero.jpg"
            alt="Our care services"
            fill
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight text-balance">
                Our Services
              </h1>
              <p className="mt-4 text-lg text-white/85 font-sans max-w-2xl mx-auto">
                Comprehensive in-home care solutions tailored to your unique
                needs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = (LucideIcons as any)[service.icon || 'Heart'] || LucideIcons.Heart
              
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group bg-card border border-border rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 bg-brand/10 text-brand">
                    <Icon className="w-7 h-7" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-serif text-foreground group-hover:text-brand transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground font-sans text-sm leading-relaxed">
                    {service.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
                  className="group bg-card border border-border rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 bg-brand/10 text-brand">
                    <Icon className="w-7 h-7" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-serif text-foreground group-hover:text-brand transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground font-sans text-sm leading-relaxed">
                    {service.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
