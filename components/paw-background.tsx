import { cn } from '@/lib/utils'

// Keep the first prints in the section padding. Only use the side margins
// when there is room outside the content and the fixed scroll indicator.
const layouts = {
  left: [
    'top-[calc(var(--section-space)*0.43)] left-[6%] size-8 -rotate-20 md:size-10',
    'top-[calc(var(--section-space)*0.54)] right-[12%] hidden size-11 rotate-35 @min-[40rem]:block',
    'top-[47%] left-(--paw-inset) hidden size-9 -rotate-30 @min-[64rem]:block',
    'top-[32%] right-[max(3.75rem,var(--paw-inset))] hidden size-10 rotate-45 @min-[90rem]:block',
    'bottom-[14%] right-[max(3.75rem,var(--paw-inset))] hidden size-9 -rotate-25 @min-[90rem]:block',
  ],
  right: [
    'top-[calc(var(--section-space)*0.46)] right-[9%] size-9 rotate-25 md:size-11',
    'top-[calc(var(--section-space)*0.58)] left-[14%] hidden size-9 -rotate-25 @min-[40rem]:block',
    'top-[30%] left-(--paw-inset) hidden size-9 rotate-40 @min-[64rem]:block',
    'top-[55%] right-[max(3.75rem,var(--paw-inset))] hidden size-10 -rotate-15 @min-[90rem]:block',
    'bottom-[14%] left-(--paw-inset) hidden size-11 -rotate-35 @min-[80rem]:block',
  ],
}

export type PawLayout = keyof typeof layouts

export function PawBackground({ layout }: { layout: PawLayout }) {
  return (
    <div
      aria-hidden="true"
      className="paw-background @container pointer-events-none absolute inset-0 overflow-hidden opacity-[0.045] [--paw-inset:clamp(.625rem,25%_-_19.5rem,6%)] dark:opacity-[0.055]"
    >
      {layouts[layout].map(position => (
        <span key={position} className={cn('paw-print absolute -translate-y-1/2', position)} />
      ))}
    </div>
  )
}
