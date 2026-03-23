'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Phone, ArrowRight } from 'lucide-react'

interface CtaProps {
  heading?: string
  description?: string
  primaryButton?: {
    label?: string
    href?: string
  }
  secondaryButton?: {
    label?: string
    href?: string
    showPhoneIcon?: boolean
  }
  image?: any
  style?: 'light' | 'dark' | 'warm'
}

export function CtaSection({
  heading = 'Ready to Get Started?',
  description = 'OnTimeCare is here to help you or your loved ones receive compassionate, quality care in the comfort of home.',
  primaryButton,
  secondaryButton,
  image,
  style = 'light',
}: CtaProps) {
  const styleClasses = {
    light: 'bg-gradient-to-b from-[#E8F5F3] to-[#D5EEEA] text-[#004146]',
    dark: 'bg-[#004146] text-white',
    warm: 'bg-warm text-white',
  }[style]

  const headingColor = style === 'light' ? 'text-[#004146]' : 'text-white'
  const descriptionColor = style === 'light' ? 'text-[#004146]/70' : 'text-white/80'

  return (
    <section id="cta" className={`py-20 ${styleClasses}`}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className={`flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16 max-w-5xl mx-auto ${image ? '' : 'text-center lg:text-center'}`}>
          {/* Text Content */}
          <div className="flex-1">
            <h2 className={`text-3xl md:text-4xl lg:text-5xl font-serif tracking-tight ${headingColor} text-balance`}>
              {heading}
            </h2>
            <p className={`mt-4 ${descriptionColor} font-sans text-lg max-w-lg mx-auto ${image ? 'lg:mx-0' : 'lg:mx-auto'}`}>
              {description}
            </p>
            <div className={`mt-8 flex flex-col sm:flex-row items-center justify-center ${image ? 'lg:justify-start' : 'lg:justify-center'} gap-4`}>
              {primaryButton && (
                <Link
                  href={primaryButton.href || '/contact'}
                  className="inline-flex items-center gap-2 bg-[#FFC658] text-[#004146] font-bold text-sm px-8 py-4 rounded-full hover:bg-[#FFD47A] hover:shadow-lg transition-all duration-200 shadow-md"
                >
                  {primaryButton.label}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
              {secondaryButton && (
                <a
                  href={secondaryButton.href || '#'}
                  className={`inline-flex items-center gap-2 font-semibold text-sm px-6 py-4 rounded-full border-2 transition-all duration-200 ${
                    style === 'light' 
                    ? 'text-[#004146] border-[#004146]/20 hover:border-[#004146]/40 hover:bg-white/50' 
                    : 'text-white border-white/20 hover:border-white/40 hover:bg-white/10'
                  }`}
                >
                  {secondaryButton.showPhoneIcon && <Phone className="w-4 h-4" />}
                  {secondaryButton.label}
                </a>
              )}
            </div>
          </div>

          {/* Image */}
          {image && (
            <div className="flex-1 max-w-md lg:max-w-lg relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src={image.url || "/images/about-care.jpg"}
                  alt={image.alt || "CTA"}
                  width={500}
                  height={400}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
