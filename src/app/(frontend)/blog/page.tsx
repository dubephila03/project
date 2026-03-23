import React from 'react'
import Image from 'next/image'
import { ArchiveSection } from '@/components/ArchiveSection'
import { CtaSection } from '@/components/CtaSection'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog - OnTimeCare',
  description: 'Stay updated with the latest news and tips from OnTimeCare.',
}

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-20">
        <div className="relative h-[40vh] min-h-[300px] bg-brand">
          <Image
            src="/images/services-hero.jpg"
            alt="Blog"
            fill
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight">
                Our Blog
              </h1>
              <p className="mt-4 text-lg text-white/85 font-sans max-w-2xl mx-auto">
                Insights, stories, and advice for home care and wellness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Archive */}
      <ArchiveSection 
        populateBy="collection" 
        relationTo="blog-posts" 
        limit={12} 
      />

      <CtaSection />
    </>
  )
}
