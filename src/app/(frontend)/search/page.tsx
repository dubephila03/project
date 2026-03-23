import React from 'react'
import { Search as SearchIcon } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q: query } = await searchParams

  return (
    <div className="pt-32 pb-24 min-h-screen bg-secondary/10">
      <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-serif mb-6">Search OnTimeCare</h1>
          <form action="/search" method="GET" className="flex gap-2 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                name="q"
                placeholder="Search for services, articles, or info..."
                defaultValue={query || ''}
                className="pl-10 h-12 bg-card border-border rounded-xl"
              />
            </div>
            <Button type="submit" className="h-12 px-8 bg-brand hover:bg-brand/90 text-white rounded-xl">
              Search
            </Button>
          </form>
        </header>

        {query ? (
          <div className="space-y-6">
            <p className="text-center text-muted-foreground">
              Search functionality is coming soon. For now, please explore our{' '}
              <a href="/services" className="text-brand hover:underline">Services</a> and{' '}
              <a href="/blog" className="text-brand hover:underline">Blog</a> pages.
            </p>
          </div>
        ) : (
          <div className="text-center text-muted-foreground">
            <p>Enter a search term to find services, articles, and information.</p>
          </div>
        )}
      </div>
    </div>
  )
}

  return (
    <div className="pt-32 pb-24 min-h-screen bg-secondary/10">
      <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-serif mb-6">Search OnTimeCare</h1>
          <form action="/search" method="GET" className="flex gap-2 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                name="q"
                placeholder="Search for services, articles, or info..."
                defaultValue={query}
                className="pl-10 h-12 bg-card border-border rounded-xl"
              />
            </div>
            <Button type="submit" className="h-12 px-8 bg-brand hover:bg-brand/90 text-white rounded-xl">
              Search
            </Button>
          </form>
        </header>

        {query ? (
          <div className="space-y-6">
            <p className="text-muted-foreground">
              Showing {results.length} results for &quot;<span className="text-foreground font-semibold">{query}</span>&quot;
            </p>
            
            <div className="grid gap-4">
              {results.map((result: any, index: number) => (
                <Link
                  key={index}
                  href={result.url || '#'}
                  className="block p-6 bg-card border border-border rounded-2xl hover:border-brand hover:shadow-md transition-all group"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] uppercase font-bold text-brand bg-brand/10 px-2 py-0.5 rounded">
                      {result.relationTo?.replace('-', ' ')}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold group-hover:text-brand transition-colors">
                    {result.title}
                  </h3>
                  {result.description && (
                    <p className="mt-2 text-muted-foreground text-sm line-clamp-2">
                      {result.description}
                    </p>
                  )}
                </Link>
              ))}

              {results.length === 0 && (
                <div className="text-center py-20 bg-card border border-dashed border-border rounded-3xl">
                  <p className="text-muted-foreground">No results found for your search.</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-muted-foreground">Enter a search term above to start exploring.</p>
          </div>
        )}
      </div>
    </div>
  )
}
