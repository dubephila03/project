import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

interface Category {
  id: string
  title: string
}

interface Document {
  id: string
  title: string
  slug: string
  description: string
  heroImage?: { url: string }
  image?: { url: string }
  categories?: Category[]
  publishedDate?: string
}

interface ArchiveProps {
  populateBy?: 'collection' | 'selection'
  relationTo?: 'blog-posts' | 'services'
  categories?: any[]
  limit?: number
  selectedDocs?: Document[]
}

// Static blog post data
const staticBlogPosts: Document[] = [
  {
    id: '1',
    title: 'The Benefits of In-Home Care for Seniors',
    slug: 'benefits-in-home-care',
    description: 'Discover how in-home care allows seniors to maintain their independence while receiving professional support.',
    image: { url: '/images/hero-caregiver.jpg' },
    categories: [{ id: 'wellness', title: 'Wellness' }],
    publishedDate: '2024-03-15',
  },
  {
    id: '2',
    title: 'Nutrition Tips for Healthy Aging',
    slug: 'nutrition-healthy-aging',
    description: 'Learn essential nutrition strategies to support overall health and wellness as we age.',
    image: { url: '/images/hero-caregiver.jpg' },
    categories: [{ id: 'health', title: 'Health' }],
    publishedDate: '2024-03-10',
  },
  {
    id: '3',
    title: 'Understanding the Cost of Home Care',
    slug: 'cost-home-care',
    description: 'A comprehensive guide to understanding home care costs and financing options available to families.',
    image: { url: '/images/hero-caregiver.jpg' },
    categories: [{ id: 'guides', title: 'Guides' }],
    publishedDate: '2024-03-05',
  },
]

// Static services data
const staticServices: Document[] = [
  {
    id: '1',
    title: 'Personal Care Services',
    slug: 'personal-care',
    description: 'Assistance with activities of daily living, hygiene, and personal grooming.',
    image: { url: '/images/hero-caregiver.jpg' },
    categories: [{ id: 'care', title: 'Care' }],
  },
  {
    id: '2',
    title: 'Companionship Care',
    slug: 'companionship-care',
    description: 'Meaningful companionship and social engagement to combat isolation and loneliness.',
    image: { url: '/images/hero-caregiver.jpg' },
    categories: [{ id: 'wellness', title: 'Wellness' }],
  },
  {
    id: '3',
    title: 'Specialized Medical Care',
    slug: 'specialized-medical-care',
    description: 'Care for specific medical conditions with trained healthcare professionals.',
    image: { url: '/images/hero-caregiver.jpg' },
    categories: [{ id: 'medical', title: 'Medical' }],
  },
]

export async function ArchiveSection({
  populateBy = 'collection',
  relationTo = 'blog-posts',
  categories,
  limit = 10,
  selectedDocs = [],
}: ArchiveProps) {
  let docs: Document[] = []

  if (populateBy === 'collection') {
    // Use static data based on relationTo
    const staticData = relationTo === 'blog-posts' ? staticBlogPosts : staticServices
    
    docs = staticData.slice(0, limit)
  } else {
    docs = selectedDocs
  }

  if (!docs.length) return null

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {docs.map((doc) => (
            <Link
              key={doc.id}
              href={`/${relationTo}/${doc.slug}`}
              className="group flex flex-col h-full bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-all"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={doc.heroImage?.url || doc.image?.url || '/images/hero-caregiver.jpg'}
                  alt={doc.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex-1 p-6 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  {doc.categories?.map((cat) => (
                    <span
                      key={cat.id}
                      className="text-[10px] uppercase tracking-wider font-bold text-brand bg-brand/10 px-2 py-1 rounded"
                    >
                      {cat.title}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-serif text-foreground group-hover:text-brand transition-colors line-clamp-2">
                  {doc.title}
                </h3>
                <p className="mt-3 text-muted-foreground text-sm line-clamp-3 font-sans">
                  {doc.description}
                </p>
                <div className="mt-auto pt-6 flex items-center text-sm font-semibold text-brand gap-1">
                  Read More <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
