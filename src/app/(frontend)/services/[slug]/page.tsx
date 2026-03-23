import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import * as LucideIcons from 'lucide-react'
import { Check } from 'lucide-react'
import { CtaSection } from '@/components/CtaSection'
import type { Metadata } from 'next'

interface ServicePageProps {
  params: Promise<{ slug: string }>
}

// Static services data
const services = [
  {
    slug: 'personal-care',
    title: 'Personal Care Services',
    description: 'Assistance with activities of daily living including bathing, dressing, grooming, and toileting.',
    icon: 'Heart',
    heroImage: { url: "/images/services-hero.jpg" },
    benefits: [
      'Professional assistance with personal hygiene',
      'Dressing and grooming support',
      'Mobility and transferring help',
      'Scheduled care routines',
      'Trained caregivers'
    ],
    content: '<p>Our personal care services provide compassionate support for daily living activities.</p>'
  },
  {
    slug: 'companionship-care',
    title: 'Companionship Care',
    description: 'Meaningful social engagement and support to combat isolation.',
    icon: 'Users',
    heroImage: { url: "/images/services-hero.jpg" },
    benefits: [
      'Social engagement and conversation',
      'Emotional support',
      'Activity companionship',
      'Quality time',
      'Reduced isolation'
    ],
    content: '<p>Combat loneliness with our professional companionship services.</p>'
  },
]

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)

  if (!service) return {}

  return {
    title: service.title,
    description: service.description,
  }
}

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params

  const service = services.find((s) => s.slug === slug)

  if (!service) notFound()

  const Icon = (LucideIcons as any)[service.icon || 'Heart'] || LucideIcons.Heart

  return (
    <>
      {/* Hero */}
      <section className="pt-20">
        <div className="relative h-[50vh] min-h-[400px] bg-brand">
          <Image
            src={service.heroImage?.url || "/images/services-hero.jpg"}
            alt={service.title}
            fill
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-4">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 bg-white/20">
                <Icon className="w-8 h-8" strokeWidth={1.5} />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight text-balance">
                {service.title}
              </h1>
              <p className="mt-4 text-lg text-white/85 font-sans max-w-2xl mx-auto">
                {service.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
            <div dangerouslySetInnerHTML={{ __html: service.content }} />
          </div>

          {/* Benefits */}
          <div>
            <h2 className="text-3xl font-serif mb-8">Key Benefits</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {service.benefits.map((benefit, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-brand flex-shrink-0 mt-1" />
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <Link href="/services" className="inline-block mt-12 text-brand hover:underline font-semibold">
            ← Back to Services
          </Link>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
                >
                  <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight">
                  {service.title}
                </h1>
                <p className="mt-4 text-lg text-white/85 font-sans max-w-2xl mx-auto">
                  {service.description}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-24">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <h2 className="text-2xl md:text-3xl font-serif text-foreground">
                  About {service.title}
                </h2>
                <div className="mt-6 text-muted-foreground leading-relaxed font-sans">
                  <RichText content={service.longDescription} />
                </div>
                {service.contentImage && (
                  <div className="mt-8 relative aspect-video rounded-2xl overflow-hidden shadow-lg">
                    <Image
                      src={service.contentImage.url}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    className="bg-brand text-white font-semibold text-sm px-6 py-3 rounded-lg hover:bg-brand/90 transition-colors"
                  >
                    Get Started Today
                  </Link>
                  <Link
                    href="/services"
                    className="bg-secondary text-foreground font-semibold text-sm px-6 py-3 rounded-lg hover:bg-secondary/80 transition-colors"
                  >
                    View All Services
                  </Link>
                </div>
              </div>

              <div className="bg-card border border-border rounded-2xl p-8 h-fit lg:sticky lg:top-24">
                <h3 className="text-xl font-serif text-foreground mb-6">
                  What&apos;s Included
                </h3>
                <ul className="space-y-4">
                  {(service.features || []).map((feature: any, i: number) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-brand/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-brand" />
                      </div>
                      <div className="grid">
                        <span className="text-foreground font-sans text-sm font-semibold">
                          {feature.title}
                        </span>
                        {feature.description && (
                          <span className="text-muted-foreground font-sans text-xs">
                            {feature.description}
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <CtaSection />
      </>
    )
  } catch (error) {
    console.error('Error fetching service:', error)
    notFound()
  }
}
