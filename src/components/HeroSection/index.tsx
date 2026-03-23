'use client'

import { useState } from 'react'
import Image from 'next/image'
import { MapPin, Star, Search } from 'lucide-react'

interface HeroProps {
  heading?: string
  subheading?: string
  backgroundImage?: any
  sideImage?: any
  ctaButton?: {
    label?: string
    href?: string
  }
  style?: 'full' | 'split'
}

export function HeroSection({
  heading = 'Home Care Is The Best Care.',
  subheading = 'Find Your Local Home Care Provider',
  backgroundImage,
  sideImage,
  ctaButton,
  style = 'full',
}: HeroProps) {
  const [zip, setZip] = useState('')

  return (
    <section className="pt-20">
      <div className={`grid ${style === 'split' ? 'lg:grid-cols-2' : ''} min-h-[80vh]`}>
        {/* Left – Brand color panel */}
        <div className="relative bg-brand flex flex-col justify-center px-8 lg:px-16 py-16 lg:py-24">
          {/* Curved edge */}
          {style === 'split' && (
            <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-16">
              <svg
                viewBox="0 0 64 600"
                preserveAspectRatio="none"
                className="h-full w-full"
                fill="hsl(var(--background))"
              >
                <path d="M64 0 C20 150 20 450 64 600 L64 0Z" />
              </svg>
            </div>
          )}

          <div className="max-w-xl relative z-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight leading-[1.1] text-white text-balance">
              {heading}
            </h1>

            <p className="mt-4 text-lg text-white/85 font-sans font-light">
              {subheading}
            </p>

            {/* ZIP search or CTA button */}
            {ctaButton ? (
              <a
                href={ctaButton.href || '#'}
                className="mt-8 inline-block bg-warm text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:bg-warm-dark transition-all"
              >
                {ctaButton.label}
              </a>
            ) : (
              <div className="mt-8 flex items-center bg-card rounded-xl shadow-lg overflow-hidden h-14 max-w-md">
                <div className="flex items-center gap-2 px-4 flex-1">
                  <MapPin className="w-5 h-5 text-muted-foreground shrink-0" />
                  <input
                    type="text"
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    placeholder="Enter zip code"
                    className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground font-sans text-sm outline-none"
                    maxLength={5}
                  />
                </div>
                <button className="bg-warm text-white font-semibold text-sm px-6 h-full hover:bg-warm-dark transition-all flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  Go
                </button>
              </div>
            )}

            {/* Google rating - keep as static for now or extract to props later */}
            <div className="mt-6 flex items-center gap-3">
              <div className="flex -space-x-2">
                {['A', 'B', 'C'].map((letter, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-white/20 border-2 border-brand flex items-center justify-center text-xs text-white font-semibold"
                  >
                    {letter}
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full bg-card border-2 border-brand flex items-center justify-center">
                  <span className="text-xs font-bold text-foreground">G</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
                <span className="text-sm font-semibold text-white ml-1">
                  4.8
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right – Hero image */}
        {(style === 'split' || sideImage) && (
          <div className="relative hidden lg:block">
            <Image
              src={sideImage?.url || '/images/hero-caregiver.jpg'}
              alt={sideImage?.alt || 'Caregiver'}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}
      </div>
    </section>
  )
}
