import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { usePathname } from 'next/navigation'
import { SiteLink } from '@/components/site-link'
import { serviceLinks, type NavigationItem } from '@/lib/navigation'

interface NavigationBarProps {
  children: ReactNode
  className?: string
}

export function NavigationBar({ children, className }: NavigationBarProps) {
  return (
    <div
      className={cn(
        'container flex h-(--header-height) shrink-0 items-center justify-between gap-2 lg:w-[calc(100%-3rem)] lg:max-w-[76rem] lg:gap-4 lg:px-0 @max-[390px]:px-3 @min-[390px]:max-sm:px-4',
        className,
      )}
    >
      {children}
    </div>
  )
}

interface SectionLinksProps {
  navigation: readonly NavigationItem[]
  active: string
  onNavigate?: () => void
}

export function SectionLinks({ navigation, active, onNavigate }: SectionLinksProps) {
  const path = usePathname()
  const links = [
    ...serviceLinks,
    ...navigation.map(({ id, label }) => ({ href: '/#' + id, label })),
  ]
  return links.map(({ href, label }) => (
    <SiteLink
      key={href}
      href={href}
      aria-current={
        href === '/#' + active
          ? 'location'
          : href === path && active === 'hero'
            ? 'page'
            : undefined
      }
      className="section-link flex min-h-11 items-center justify-center rounded-sm aria-[current=location]:text-fern aria-[current=page]:text-fern"
      onClick={onNavigate}
    >
      <span className="pen-mark">{label}</span>
    </SiteLink>
  ))
}
