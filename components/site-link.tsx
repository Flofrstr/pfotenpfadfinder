'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ComponentPropsWithRef } from 'react'
import { previewLink } from '@/lib/hero-variants'

interface SiteLinkProps extends ComponentPropsWithRef<'a'> {
  href: string
}

// Native fragment navigation also scrolls on a second click on the same URL.
// Only ask the App Router for data when the destination is a different page.
export function SiteLink({ href, onClick, children, ...props }: SiteLinkProps) {
  const path = usePathname()
  const destination = previewLink(path, href)
  if (destination === path)
    return (
      <a {...props} href="#main-content" onClick={onClick}>
        {children}
      </a>
    )
  if (!destination.startsWith(path + '#')) {
    return (
      <Link {...props} prefetch={false} href={destination} onClick={onClick}>
        {children}
      </Link>
    )
  }
  return (
    <a
      {...props}
      href={destination}
      onClick={event => {
        onClick?.(event)
        // Keep query parameters and unsent form data when arriving via a campaign URL.
        if (
          window.location.search &&
          !event.defaultPrevented &&
          event.button === 0 &&
          !event.ctrlKey &&
          !event.metaKey &&
          !event.altKey &&
          !event.shiftKey
        ) {
          event.preventDefault()
          window.location.assign(event.currentTarget.hash)
        }
      }}
    >
      {children}
    </a>
  )
}
