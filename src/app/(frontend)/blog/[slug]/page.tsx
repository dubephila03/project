import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CtaSection } from '@/components/CtaSection'
import type { Metadata } from 'next'

interface PostPageProps {
  params: Promise<{ slug: string }>
}

// Sample blog posts data
const blogPosts = [
  {
    slug: 'benefits-in-home-care',
    title: 'The Benefits of In-Home Care for Seniors',
    description: 'Discover how in-home care allows seniors to maintain their independence while receiving professional support.',
    content: '<p>In-home care provides seniors with the opportunity to age in place with dignity and independence. Learn more about the benefits...</p>',
    heroImage: { url: '/images/hero-caregiver.jpg' },
    categories: [{ id: 'wellness', title: 'Wellness' }],
    publishedDate: '2024-03-15',
  },
  {
    slug: 'nutrition-healthy-aging',
    title: 'Nutrition Tips for Healthy Aging',
    description: 'Learn essential nutrition strategies to support overall health and wellness as we age.',
    content: '<p>A balanced diet is crucial for healthy aging. Here are some essential nutrition tips...</p>',
    heroImage: { url: '/images/hero-caregiver.jpg' },
    categories: [{ id: 'health', title: 'Health' }],
    publishedDate: '2024-03-10',
  },
]

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) return {}

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      images: post.heroImage?.url ? [{ url: post.heroImage.url }] : [],
    },
  }
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export default async function BlogPostPage({ params }: PostPageProps) {
  const { slug } = await params

  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) notFound()

  return (
    <>
      <article className="pt-32 pb-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <header className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              {post.categories?.map((cat, i) => (
                <span
                  key={i}
                  className="text-xs uppercase tracking-widest font-bold text-brand bg-brand/10 px-3 py-1 rounded-full"
                >
                  {cat.title}
                </span>
              ))}
              <time className="text-sm text-muted-foreground">
                {new Date(post.publishedDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight text-foreground leading-[1.1]">
              {post.title}
            </h1>
          </header>

          {post.heroImage && (
            <div className="relative aspect-video rounded-3xl overflow-hidden mb-12 shadow-2xl">
              <Image
                src={post.heroImage.url}
                alt={post.title}
                fill
                className="object-cover"
              />
            </div>
          )}

          <div className="prose prose-lg dark:prose-invert max-w-none">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </div>

          <Link href="/blog" className="inline-block mt-12 text-brand hover:underline font-semibold">
            ← Back to Blog
          </Link>
        </div>
      </article>

      <CtaSection />
    </>
  )
}
                  className="object-cover"
                  priority
                />
              </div>
            )}

            <div className="prose prose-lg prose-brand dark:prose-invert max-w-none">
              <RichText content={post.content} />
            </div>

            <footer className="mt-16 pt-16 border-t border-border">
              <div className="flex items-center justify-between gap-8">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
                >
                  ← Back to Blog
                </Link>
                {/* Social Share placeholder */}
              </div>
            </footer>
          </div>
        </article>

        <CtaSection />
      </>
    )
  } catch (error) {
    console.error('Error fetching post:', error)
    notFound()
  }
}
