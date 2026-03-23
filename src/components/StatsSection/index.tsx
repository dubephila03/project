interface StatItem {
  value: string
  label: string
}

interface StatsProps {
  stats?: StatItem[]
  style?: 'brand' | 'teal' | 'white'
}

export function StatsSection({
  stats = [],
  style = 'brand',
}: StatsProps) {
  const styleClasses = {
    brand: 'bg-brand text-white',
    teal: 'bg-[#004146] text-white',
    white: 'bg-background text-foreground border-y',
  }[style]

  const labelColor = style === 'white' ? 'text-muted-foreground' : 'text-white/70'

  return (
    <section id="stats" className={`py-24 ${styleClasses}`}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-16">
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <span className="font-serif text-2xl leading-tight">OnTime</span>
              <span className={`font-serif text-sm italic -mt-1 ${labelColor}`}>
                Care
              </span>
            </div>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-serif tracking-tight">
              By the Numbers
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stats.length > 0 ? (
            stats.map((stat, i) => (
              <div key={i} className="text-center lg:text-left">
                <div className="text-4xl md:text-5xl font-serif tracking-tight tabular-nums">
                  {stat.value}
                </div>
                <p className={`mt-3 ${labelColor} font-sans leading-relaxed text-sm max-w-xs`}>
                  {stat.label}
                </p>
              </div>
            ))
          ) : (
            <>
              <div className="text-center lg:text-left">
                <div className="text-4xl md:text-5xl font-serif tracking-tight tabular-nums">45</div>
                <p className={`mt-3 ${labelColor} font-sans leading-relaxed text-sm max-w-xs`}>Years of Experience</p>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-4xl md:text-5xl font-serif tracking-tight tabular-nums">4.8/5</div>
                <p className={`mt-3 ${labelColor} font-sans leading-relaxed text-sm max-w-xs`}>Average Rating</p>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-4xl md:text-5xl font-serif tracking-tight tabular-nums">20,000+</div>
                <p className={`mt-3 ${labelColor} font-sans leading-relaxed text-sm max-w-xs`}>Clients Served</p>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
