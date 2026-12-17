import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  className?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  tone = 'dark',
  className = '',
}: SectionHeadingProps) {
  const light = tone === 'light'
  return (
    <div
      data-reveal="up"
      className={[
        align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl',
        className,
      ].join(' ')}
    >
      <p className={['eyebrow', light ? 'text-champagne' : 'text-forest/70'].join(' ')}>{eyebrow}</p>
      <h2 className={['display display-2 mt-4', light ? 'text-ivory' : 'text-charcoal'].join(' ')}>{title}</h2>
      {intro && (
        <p
          className={[
            'mt-5 max-w-2xl text-[0.98rem] font-light leading-[1.85]',
            align === 'center' ? 'mx-auto' : '',
            light ? 'text-ivory/70' : 'text-charcoal/70',
          ].join(' ')}
        >
          {intro}
        </p>
      )}
    </div>
  )
}
