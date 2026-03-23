'use client'

import Link from 'next/link'
import * as LucideIcons from 'lucide-react'

interface CardProps {
  icon?: string
  title: string
  description?: string
  link?: string
}

interface ServiceCardsProps {
  heading?: string
  subheading?: string
  cards?: CardProps[]
  columns?: '2' | '3' | '4'
  backgroundColor?: 'white' | 'gray' | 'teal'
}

export function ServiceCards({
  heading,
  subheading,
  cards = [],
  columns = '3',
  backgroundColor = 'white',
}: ServiceCardsProps) {
  const bgColorClass = {
    white: 'bg-transparent',
    gray: 'bg-muted/50',
    teal: 'bg-brand/5',
  }[backgroundColor]

  const gridColsClass = {
    '2': 'md:grid-cols-2',
    '3': 'md:grid-cols-3',
    '4': 'md:grid-cols-4',
  }[columns]

  return (
    <section className={`py-12 ${bgColorClass}`}>
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {(heading || subheading) && (
          <div className="mb-12 text-center">
            {heading && <h2 className="text-3xl font-serif mb-4">{heading}</h2>}
            {subheading && <p className="text-muted-foreground">{subheading}</p>}
          </div>
        )}
        <div className={`grid ${gridColsClass} gap-6`}>
          {cards.map((card, index) => {
            const Icon = (LucideIcons as any)[card.icon || 'Heart'] || LucideIcons.Heart
            const CardWrapper = card.link ? Link : 'div'

            return (
              <CardWrapper
                key={index}
                href={card.link || '#'}
                className={`bg-card border border-border rounded-2xl p-6 flex flex-col items-start gap-4 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 ${card.link ? 'cursor-pointer group' : ''}`}
              >
                <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center shrink-0 group-hover:bg-brand/20 transition-colors">
                  <Icon className="w-6 h-6 text-brand" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-foreground text-base">
                    {card.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2 font-sans leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </CardWrapper>
            )
          })}
        </div>
      </div>
    </section>
  )
}
