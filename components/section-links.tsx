import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { OfferMenu } from '@/components/offer-menu'
import { SiteLink } from '@/components/site-link'
import type { NavigationItem } from '@/lib/navigation'

interface NavigationBarProps {
  children: ReactNode
  className?: string
}

export function NavigationBar({ children, className }: NavigationBarProps) {
  return (
    <div
      className={cn(
        'container flex h-(--header-height) shrink-0 items-center justify-between gap-2 lg:max-xl:px-[3vw] @max-[390px]:px-3 @min-[390px]:max-sm:px-4',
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
  return navigation.map(({ id, label }) =>
    id === 'angebot' ? (
      <OfferMenu key={id} label={label} active={active === id} onNavigate={onNavigate} />
    ) : (
      <SiteLink
        key={id}
        href={'/#' + id}
        aria-current={id === active ? 'location' : undefined}
        className="section-link flex min-h-11 items-center justify-center gap-2 rounded-sm aria-[current=location]:text-fern"
        onClick={onNavigate}
      >
        <span className="pen-mark">{label}</span>
      </SiteLink>
    ),
  )
}
