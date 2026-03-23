import React from 'react'
import { serializeLexical } from './serialize'

export const RichText: React.FC<{ content: any; className?: string }> = ({ content, className }) => {
  if (!content) return null

  return (
    <div className={`prose prose-slate max-w-none dark:prose-invert ${className}`}>
      {serializeLexical(content)}
    </div>
  )
}
