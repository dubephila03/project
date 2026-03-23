import Image from 'next/image'
import Link from 'next/link'
import { RichText } from '../RichText'

interface AboutProps {
  content?: any
  alignment?: 'left' | 'center' | 'right'
  backgroundColor?: 'white' | 'gray' | 'teal' | 'brand'
  image?: any
}

export function AboutSection({
  content,
  alignment = 'left',
  backgroundColor = 'white',
  image,
}: AboutProps) {
  const bgColorClass = {
    white: 'bg-background',
    gray: 'bg-muted',
    teal: 'bg-brand/10',
    brand: 'bg-brand text-white',
  }[backgroundColor]

  return (
    <section id="about" className={`py-24 ${bgColorClass}`}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className={`grid lg:grid-cols-2 gap-16 items-center ${alignment === 'right' ? 'lg:flex-row-reverse' : ''}`}>
          <div className="relative">
            <Image
              src={image?.url || "/images/about-care.jpg"}
              alt={image?.alt || "Caregiving"}
              width={600}
              height={500}
              className="rounded-2xl w-full object-cover max-h-[500px]"
            />
            <div className={`absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl -z-10 ${backgroundColor === 'brand' ? 'bg-white/10' : 'bg-brand/10'}`} />
          </div>

          <div className={alignment === 'center' ? 'text-center mx-auto' : ''}>
            {content ? (
              <RichText content={content} className={backgroundColor === 'brand' ? 'prose-invert' : ''} />
            ) : (
              <>
                <h2 className="text-3xl md:text-4xl font-serif tracking-tight text-foreground leading-[1.15] text-balance">
                  Expert home care, tailored to every individual&apos;s unique needs
                </h2>
                <p className="mt-6 text-muted-foreground leading-relaxed max-w-[65ch] font-sans">
                  OnTimeCare was founded on the idea that individuals should receive
                  kind, compassionate, and qualified in-home care tailored to their
                  unique needs and in their preferred surroundings. More than 45
                  years later, this remains our top goal.
                </p>
                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="inline-flex items-center bg-brand text-white font-semibold text-sm px-6 py-3 rounded-lg hover:bg-brand/90 transition-colors"
                  >
                    Get Care Today
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
