'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Activity,
  HeartPulse,
  User,
  ArrowRight,
  Clock,
  Shield,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const levels = [
  {
    icon: Activity,
    title: 'Active Care',
    desc: 'Virtual visits, appointment reminders and companionship via OnTime Connect technology.',
    color: 'bg-brand/10 text-brand',
    href: '/services/active-care',
  },
  {
    icon: HeartPulse,
    title: 'Wellness Care',
    desc: 'In-person companionship and assistance with chores, meals, medication reminders, and transportation.',
    color: 'bg-warm/20 text-warm',
    href: '/services/wellness-care',
  },
  {
    icon: User,
    title: 'Personal Care',
    desc: 'Regular assistance with dressing, mobility, and incontinence care in addition to companionship.',
    color: 'bg-accent/20 text-accent-foreground',
    href: '/services/personal-care',
  },
  {
    icon: ArrowRight,
    title: 'Transition Care',
    desc: 'Assistance with discharge, transportation, home mobility, and recovery for those returning home from a hospital.',
    color: 'bg-brand/10 text-brand',
    href: '/services/transition-care',
  },
  {
    icon: Clock,
    title: 'Care on Demand',
    desc: 'Occasional help for emergencies or gaps in family visits; includes services from personal care to companionship.',
    color: 'bg-warm/20 text-warm',
    href: '/services/care-on-demand',
  },
  {
    icon: Shield,
    title: 'Specialized Care',
    desc: 'Support by caregivers with advanced skills for chronic conditions such as dementia, cardiac events, or hospice care.',
    color: 'bg-accent/20 text-accent-foreground',
    href: '/services/specialized-care',
  },
]

export function CareLevels() {
  const [active, setActive] = useState(0)

  return (
    <section id="services" className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif tracking-tight text-foreground text-balance">
            Find the right level of care for yourself or your loved ones
          </h2>
          <p className="mt-4 text-muted-foreground font-sans leading-relaxed">
            OnTimeCare&apos;s Total Care Solutions delivers the right level of
            in-home care at every moment, evolving alongside you or your loved
            one&apos;s needs.
          </p>
          <Link
            href="/services"
            className="mt-4 inline-flex items-center gap-1 text-sm text-brand font-semibold hover:underline"
          >
            View Our Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8">
          {/* Tabs */}
          <div className="flex flex-col gap-2">
            {levels.map((level, i) => (
              <button
                key={level.title}
                onClick={() => setActive(i)}
                className={cn(
                  'text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-3',
                  active === i
                    ? 'bg-card border-brand shadow-sm'
                    : 'bg-transparent border-transparent hover:bg-card/60'
                )}
              >
                <div
                  className={cn(
                    'w-10 h-10 rounded-lg flex items-center justify-center shrink-0',
                    level.color
                  )}
                >
                  <level.icon className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <span className="font-sans font-semibold text-sm text-foreground">
                  {level.title}
                </span>
              </button>
            ))}
          </div>

          {/* Detail panel */}
          <div className="bg-card rounded-2xl border border-border p-8 lg:p-12 flex flex-col justify-center">
            <div
              className={cn(
                'w-14 h-14 rounded-xl flex items-center justify-center mb-6',
                levels[active].color
              )}
            >
              {(() => {
                const Icon = levels[active].icon
                return <Icon className="w-7 h-7" strokeWidth={1.5} />
              })()}
            </div>
            <h3 className="text-2xl font-serif text-foreground">
              {levels[active].title}
            </h3>
            <p className="mt-4 text-muted-foreground leading-relaxed font-sans max-w-[65ch]">
              {levels[active].desc}
            </p>
            <p className="mt-2 text-muted-foreground leading-relaxed font-sans text-sm">
              Includes access to our Wellness Hub technology featuring OnTime
              Connect.
            </p>
            <Link
              href={levels[active].href}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
            >
              Learn More <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
