import React, { Fragment } from 'react'
import {
  IS_BOLD,
  IS_ITALIC,
  IS_STRIKETHROUGH,
  IS_UNDERLINE,
  IS_CODE,
  IS_SUBSCRIPT,
  IS_SUPERSCRIPT,
} from './nodeFormat'

export function serializeLexical(children: any[]): React.ReactNode[] {
  return children
    .map((node, index) => {
      if (node.type === 'text') {
        let text = <span key={index}>{node.text}</span>
        if (node.format & IS_BOLD) text = <strong key={index}>{text}</strong>
        if (node.format & IS_ITALIC) text = <em key={index}>{text}</em>
        if (node.format & IS_UNDERLINE) text = <span key={index} style={{ textDecoration: 'underline' }}>{text}</span>
        if (node.format & IS_STRIKETHROUGH) text = <span key={index} style={{ textDecoration: 'line-through' }}>{text}</span>
        if (node.format & IS_CODE) text = <code key={index}>{text}</code>
        return text
      }

      if (!node) return null

      const serializedChildren = node.children ? serializeLexical(node.children) : null

      switch (node.type) {
        case 'root':
          return <Fragment key={index}>{serializedChildren}</Fragment>
        case 'heading':
          const Tag = node.tag as keyof JSX.IntrinsicElements
          return <Tag key={index}>{serializedChildren}</Tag>
        case 'list':
          if (node.listType === 'bullet') return <ul key={index}>{serializedChildren}</ul>
          return <ol key={index}>{serializedChildren}</ol>
        case 'listitem':
          return <li key={index}>{serializedChildren}</li>
        case 'link':
          return (
            <a
              key={index}
              href={node.fields.url}
              target={node.fields.newTab ? '_blank' : undefined}
              rel={node.fields.newTab ? 'noopener noreferrer' : undefined}
            >
              {serializedChildren}
            </a>
          )
        default:
          return <p key={index}>{serializedChildren}</p>
      }
    })
    .filter(Boolean)
}
