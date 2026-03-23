import { Star, ArrowRight } from 'lucide-react'

const reviews = [
  {
    name: 'Robert Martinez',
    time: '1 day ago',
    text: 'Thank you OnTimeCare for the amazing and professional staff you have, all of them truly care givers, always nice and helpful.',
  },
  {
    name: 'Jennifer Williams',
    time: '2 days ago',
    text: 'The caregiver assigned to my mother is wonderful. She has great self-initiative, attentive, compassionate, eager to help, and thorough.',
  },
  {
    name: 'David Thompson',
    time: '3 days ago',
    text: 'The team was so helpful and kind when my father was recovering. I highly recommend them to anyone in need of a caregiver.',
  },
]

export function ReviewsSection() {
  return (
    <section className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              <span className="font-semibold text-foreground">4.8</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif tracking-tight text-foreground">
              Loved by Care Recipients & Family Members
            </h2>
            <p className="mt-3 text-muted-foreground font-sans">
              Hear about people&apos;s direct experience with our home care
              professionals.
            </p>
          </div>
          <a
            href="/company/reviews"
            className="inline-flex items-center gap-1 text-sm text-brand font-semibold hover:underline shrink-0"
          >
            View More Reviews <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-card border border-border rounded-2xl p-6"
            >
              <p className="text-sm text-foreground leading-relaxed font-sans">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand/10 flex items-center justify-center">
                  <span className="text-xs font-semibold text-brand">
                    {review.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </span>
                </div>
                <div>
                  <span className="text-sm font-semibold text-foreground">
                    {review.name}
                  </span>
                  <p className="text-xs text-muted-foreground">{review.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
