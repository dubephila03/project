import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{
    slug: string[]
  }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return {
    title: 'Page Not Found',
  }
}

export default async function DynamicPage({ params }: PageProps) {
  // Since we're using a static site without CMS, dynamic pages are not available
  // Users should navigate using the main navigation menu
  notFound()
}
