import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const posts = [
  {
    title: 'Pediatric Home Care for Children with Complex Medical Conditions',
    category: 'Home Care',
    slug: 'pediatric-home-care',
  },
  {
    title: 'Why a Holistic Approach to Home Care Technology Matters',
    category: 'Technology',
    slug: 'holistic-home-care-technology',
  },
  {
    title: 'Discover Your Caregiving Style: 7 Types of Family Caregivers',
    category: 'Caregivers',
    slug: 'caregiving-styles',
  },
]

export function BlogSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-serif tracking-tight text-foreground mb-12">
          Related Home Care Tips
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link
              key={post.title}
              href={`/blog/${post.slug}`}
              className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="h-48 bg-secondary flex items-center justify-center">
                <span className="text-3xl font-serif text-muted-foreground/30">
                  OnTimeCare
                </span>
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold text-brand uppercase tracking-wider">
                  {post.category}
                </span>
                <h3 className="mt-2 font-sans font-semibold text-foreground text-sm leading-snug group-hover:text-brand transition-colors">
                  {post.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-sm text-brand font-semibold hover:underline"
          >
            Read More Expert Tips <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
