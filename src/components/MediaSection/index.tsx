import React from 'react'
import Image from 'next/image'

interface MediaProps {
  media?: any
  caption?: string
  size?: 'normal' | 'wide' | 'full'
}

export function MediaSection({
  media,
  caption,
  size = 'normal',
}: MediaProps) {
  if (!media) return null

  const sizeClasses = {
    normal: 'max-w-4xl px-4',
    wide: 'max-w-6xl px-4',
    full: 'max-w-none px-0',
  }[size]

  return (
    <section className={`py-12 mx-auto ${sizeClasses}`}>
      <div className="relative overflow-hidden rounded-2xl shadow-lg">
        {media.mimeType?.includes('video') ? (
          <video
            src={media.url}
            autoPlay
            muted
            loop
            className="w-full h-auto object-cover"
          />
        ) : (
          <Image
            src={media.url}
            alt={media.alt || 'Media'}
            width={media.width || 1200}
            height={media.height || 800}
            className="w-full h-auto object-cover"
          />
        )}
      </div>
      {caption && (
        <p className="mt-4 text-center text-sm text-muted-foreground font-sans italic">
          {caption}
        </p>
      )}
    </section>
  )
}
