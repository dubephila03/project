import React, { Fragment } from 'react'
import { HeroSection } from '../HeroSection'
import { ServiceCards } from '../ServiceCards'
import { AboutSection } from '../AboutSection'
import { CtaSection } from '../CtaSection'
import { StatsSection } from '../StatsSection'
import { FaqSection } from '../FaqSection'
import { ArchiveSection } from '../ArchiveSection'
import { MediaSection } from '../MediaSection'

const blockComponents = {
  hero: HeroSection,
  content: AboutSection,
  cta: CtaSection,
  'feature-cards': ServiceCards,
  stats: StatsSection,
  faq: FaqSection,
  archive: ArchiveSection,
  media: MediaSection,
}

export const RenderBlocks: React.FC<{ blocks: any[] }> = ({ blocks }) => {
  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (!hasBlocks) return null

  return (
    <Fragment>
      {blocks.map((block, index) => {
        const { blockType } = block

        if (blockType && blockType in blockComponents) {
          const Block = blockComponents[blockType as keyof typeof blockComponents]

          if (Block) {
            return (
              <section key={index} id={`block-${index}`}>
                {/* @ts-expect-error */}
                <Block {...block} />
              </section>
            )
          }
        }

        return null
      })}
    </Fragment>
  )
}
