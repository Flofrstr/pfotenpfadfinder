'use client'

import { ArrowRight, Check, ChevronDown, PawPrint, Ruler } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { SiteLink } from '@/components/site-link'
import { useHydrated } from '@/components/use-hydrated'
import { cn } from '@/lib/utils'

const services = [
  { href: '/hundebetreuung', label: 'Hundebetreuung', icon: PawPrint },
  { href: '/maulkorbberatung', label: 'Maulkorbberatung', icon: Ruler },
]

interface OfferMenuProps {
  label: string
  active: boolean
  onNavigate?: () => void
}

export function OfferMenu({ label, active, onNavigate }: OfferMenuProps) {
  const [open, setOpen] = useState(false)
  const hydrated = useHydrated()
  const path = usePathname()
  const panelId = useId()
  const container = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return undefined
    const close = () => setOpen(false)
    const outside = (event: Event) => {
      if (event.target instanceof Node && !container.current?.contains(event.target)) close()
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      // Dismiss only the submenu when it is inside the mobile navigation dialog.
      event.preventDefault()
      close()
      trigger.current?.focus({ preventScroll: true })
    }
    const desktop = window.matchMedia('(min-width: 64rem)')
    desktop.addEventListener('change', close)
    // Collapsing the inline mobile list on pointerdown would move the tapped link before click.
    document.addEventListener('click', outside)
    if (desktop.matches) document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    window.addEventListener('popstate', close)
    return () => {
      desktop.removeEventListener('change', close)
      document.removeEventListener('click', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
      window.removeEventListener('popstate', close)
    }
  }, [open])

  function navigate() {
    setOpen(false)
    onNavigate?.()
  }

  const content = (
    <>
      <span className="pen-mark">{label}</span>
      <ChevronDown
        aria-hidden="true"
        className={cn(
          'size-[.8em] motion-safe:transition-transform lg:size-4',
          open && 'rotate-180',
        )}
      />
    </>
  )

  const control =
    'section-link flex min-h-11 w-full items-center justify-center gap-1.5 rounded-sm aria-[current=location]:text-fern'
  if (!hydrated)
    return (
      <SiteLink className={control} href="/#angebot">
        {content}
      </SiteLink>
    )

  function moveFocus(event: ReactKeyboardEvent<HTMLElement>) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    const direction = event.key === 'ArrowDown' ? 1 : -1
    if (!open) setOpen(true)
    const target = event.currentTarget
    requestAnimationFrame(() => {
      const links = Array.from(container.current?.querySelectorAll('a') ?? [])
      const index = links.findIndex(link => link === target)
      const start = direction === 1 ? 0 : links.length - 1
      links[index < 0 ? start : (index + direction + links.length) % links.length]?.focus()
    })
  }

  return (
    <div ref={container} className={cn('relative', open && 'max-lg:short-landscape:col-span-2')}>
      <button
        type="button"
        ref={trigger}
        onKeyDown={moveFocus}
        className={control}
        aria-current={active ? 'location' : undefined}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
      >
        {content}
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="mt-2 rounded-2xl border bg-card p-2 text-left font-sans text-sm leading-normal font-semibold tracking-normal text-foreground [text-shadow:none] max-lg:mx-auto max-lg:mb-2 lg:absolute lg:top-full lg:-left-4 lg:z-10 lg:w-[17rem] lg:shadow-lg"
      >
        <div className="grid gap-1 max-lg:short-landscape:grid-cols-2">
          {services.map(({ href, label: name, icon: Icon }) => (
            <SiteLink
              key={href}
              href={href}
              aria-current={path === href ? 'page' : undefined}
              onClick={navigate}
              onKeyDown={moveFocus}
              className="flex min-h-12 items-center gap-3 rounded-xl px-3 py-2 hover:bg-grass focus-visible:bg-grass focus-visible:outline-offset-0 aria-[current=page]:bg-grass"
            >
              <Icon className="size-5 shrink-0 text-fern" aria-hidden="true" />
              {name}
              {path === href && <Check className="ml-auto size-4 text-fern" aria-hidden="true" />}
            </SiteLink>
          ))}
        </div>
        <SiteLink
          href="/#angebot"
          onClick={navigate}
          onKeyDown={moveFocus}
          className="mt-1 flex min-h-11 items-center justify-center gap-2 border-t text-fern underline-offset-4 hover:underline"
        >
          Alle Angebote
          <ArrowRight className="size-4" aria-hidden="true" />
        </SiteLink>
      </div>
    </div>
  )
}
