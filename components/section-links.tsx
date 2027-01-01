'use client'

import { ChevronDown } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useId, useRef, type ReactNode } from 'react'
import { SiteLink } from '@/components/site-link'
import { isDraft } from '@/lib/hero-variants'
import { navigation } from '@/lib/navigation'
import { cn } from '@/lib/utils'

interface NavigationBarProps {
  children: ReactNode
  className?: string
}

export function NavigationBar({ children, className }: NavigationBarProps) {
  return (
    <div
      className={cn(
        'container flex h-(--header-height) shrink-0 items-center justify-between gap-2 lg:w-[calc(100%-3rem)] lg:max-w-(--page-width) lg:gap-4 lg:px-0 @max-[24.375rem]:px-3 @min-[24.375rem]:max-sm:px-4',
        className,
      )}
    >
      {children}
    </div>
  )
}

interface SectionLinksProps {
  active: string
  onNavigate?: () => void
}

export function SectionLinks({ active, onNavigate }: SectionLinksProps) {
  const path = usePathname()
  const currentPage = isDraft(path) ? '/' : path
  const group = useId()
  const list = useRef<HTMLUListElement>(null)

  const collapse = useCallback((restoreFocus = false) => {
    const open = list.current?.querySelector<HTMLDetailsElement>('details[open]')
    if (!open) return
    open.open = false
    if (restoreFocus) open.querySelector('summary')?.focus({ preventScroll: true })
  }, [])

  function navigate() {
    collapse()
    onNavigate?.()
  }

  useEffect(() => {
    const root = list.current
    if (!root) return undefined
    const mobile = Boolean(onNavigate)
    const desktop = window.matchMedia('(min-width: 64rem)')
    const dismiss = (event: Event) => {
      if (!(event.target instanceof Node)) return
      // Collapsing on mobile focus would move the tapped link before the click fires.
      if (mobile && event.type === 'focusin') return
      const scope = !mobile ? root.querySelector('details[open]')?.parentElement : root
      if (scope && !scope.contains(event.target)) collapse()
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && root.querySelector('details[open]')) {
        // Close only the section list on the first Escape inside the mobile dialog.
        event.preventDefault()
        collapse(true)
      }
    }
    const reset = () => collapse()
    document.addEventListener('click', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    desktop.addEventListener('change', reset)
    return () => {
      document.removeEventListener('click', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
      desktop.removeEventListener('change', reset)
    }
  }, [collapse, onNavigate])

  return (
    <ul
      ref={list}
      className="@min-[63rem]:flex @min-[63rem]:items-center @min-[63rem]:justify-center @min-[63rem]:gap-[clamp(1rem,6vw-3rem,3.5rem)] short-landscape:@max-[63rem]:contents"
    >
      {navigation.map(page => {
        const current = page.path === currentPage
        return (
          <li
            key={page.path}
            className="relative min-w-0 @max-[63rem]:border-b @max-[63rem]:border-foreground/15 @min-[63rem]:shrink-0"
          >
            <SiteLink
              href={page.path === '/' ? '/#hero' : page.path}
              aria-current={current ? 'page' : undefined}
              onClick={navigate}
              className="section-link mr-11 flex min-h-15 items-center rounded-sm wrap-anywhere aria-[current=page]:text-fern @min-[63rem]:min-h-11 @min-[63rem]:whitespace-nowrap short-landscape:min-h-11"
            >
              <span className="pen-mark">{page.label}</span>
            </SiteLink>
            <details name={group} className="group/sections">
              <summary
                aria-label={page.label + ' – Abschnitte'}
                className="absolute top-2 right-0 grid size-11 list-none place-items-center rounded-full text-fern outline-offset-0 @min-[63rem]:top-0 short-landscape:top-0 [&::-webkit-details-marker]:hidden"
              >
                <ChevronDown
                  aria-hidden="true"
                  className="size-8 rounded-full bg-grass p-1.5 transition-[rotate,color,background-color] group-open/sections:rotate-180 group-open/sections:bg-fern group-open/sections:text-background @min-[63rem]:size-7 @min-[63rem]:p-[5px] [summary:hover_&]:bg-fern [summary:hover_&]:text-background"
                />
              </summary>
              <ul className="pb-3 text-base font-medium @max-[63rem]:pl-3 @min-[63rem]:absolute @min-[63rem]:top-[calc(100%+.75rem)] @min-[63rem]:left-1/2 @min-[63rem]:max-h-[calc(100dvh-var(--header-height)-1rem)] @min-[63rem]:w-60 @min-[63rem]:-translate-x-1/2 @min-[63rem]:overflow-y-auto @min-[63rem]:rounded-md @min-[63rem]:border @min-[63rem]:bg-card @min-[63rem]:p-2 @min-[63rem]:text-[.9375rem] @min-[63rem]:shadow-lg">
                {page.sections.map(({ id, label }) => (
                  <li key={id}>
                    <SiteLink
                      href={page.path + '#' + id}
                      aria-current={current && active === id ? 'location' : undefined}
                      onClick={navigate}
                      className="flex min-h-11 items-center gap-3 rounded-sm px-3 text-foreground transition-colors hover:bg-secondary focus-visible:outline-offset-[-2px] aria-[current=location]:bg-grass aria-[current=location]:font-semibold aria-[current=location]:text-fern"
                    >
                      <span>{label}</span>
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </details>
          </li>
        )
      })}
    </ul>
  )
}
