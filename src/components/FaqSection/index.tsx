'use client'

import React from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { RichText } from '../RichText'

interface FaqItem {
  question: string
  answer: any
}

interface FaqProps {
  heading?: string
  subheading?: string
  items?: FaqItem[]
}

export function FaqSection({
  heading = 'Frequently Asked Questions',
  subheading,
  items = [],
}: FaqProps) {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-serif tracking-tight text-foreground">
            {heading}
          </h2>
          {subheading && (
            <p className="mt-3 text-muted-foreground font-sans">
              {subheading}
            </p>
          )}
        </div>

        <Accordion type="single" collapsible className="w-full">
          {items.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left font-sans font-semibold">
                {item.question}
              </AccordionTrigger>
              <AccordionContent>
                <RichText content={item.answer} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
