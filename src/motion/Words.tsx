import type { ElementType } from 'react'

// Parte un texto en palabras enmascaradas (.w > .wi) para animarlas una a una.
export function Words({ text, as: Tag = 'span', className }: { text: string; as?: ElementType; className?: string }) {
  const words = text.split(' ')
  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, i) => (
        <span className="w" aria-hidden="true" key={i}>
          <span className="wi">{word}</span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}
