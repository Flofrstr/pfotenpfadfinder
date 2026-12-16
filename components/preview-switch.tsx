'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { EyeOff, PanelsTopLeft } from 'lucide-react'
import { isDraft, variants } from '@/lib/hero-variants'

export function PreviewSwitch() {
  const path = usePathname()
  const [visible, setVisible] = useState(true)
  if (!isDraft(path)) return null
  if (!visible)
    return (
      <button
        type="button"
        onClick={() => setVisible(true)}
        title="Varianten anzeigen"
        aria-label="Varianten anzeigen"
        className="fixed right-3 bottom-3 z-40 grid size-10 place-items-center rounded-sm bg-ink text-paper"
      >
        <PanelsTopLeft className="size-4" aria-hidden="true" />
      </button>
    )

  return (
    <nav
      aria-label="Hero-Entwürfe"
      className="preview-switch relative flex min-h-11 items-center justify-center gap-1 bg-ink px-1 text-[.7rem] font-semibold text-paper sm:gap-3 sm:text-xs"
    >
      <span className="absolute left-6 hidden items-center gap-2 text-sand lg:flex">
        <PanelsTopLeft className="size-4" aria-hidden="true" />
        Hero-Vorschau
      </span>
      <Link prefetch={false} href="/" className="rounded-sm px-1.5 py-2 hover:underline sm:px-3">
        Startseite
      </Link>
      <span className="mx-1 h-4 w-px bg-paper/25" aria-hidden="true" />
      {variants.map(({ id, name }) => (
        <a
          key={id}
          href={'/entwurf/' + id}
          aria-label={'Variante ' + id + ' – ' + name}
          aria-current={path === '/entwurf/' + id ? 'page' : undefined}
          className="flex items-center justify-center gap-1 rounded-sm px-2 py-1.5 transition-colors hover:bg-paper/15 aria-[current=page]:bg-ivory aria-[current=page]:text-ink max-[530px]:size-9 sm:gap-2 sm:px-3"
        >
          <span className="font-bold">{id}</span>
          <span className="max-[530px]:hidden">{name}</span>
        </a>
      ))}
      <button
        type="button"
        className="flex min-h-10 items-center justify-center gap-2 px-2 text-ivory hover:text-paper md:right-4 lg:absolute"
        aria-label="Varianten ausblenden"
        title="Varianten ausblenden"
        onClick={() => setVisible(false)}
      >
        <EyeOff className="size-4" aria-hidden="true" />
        <span className="hidden lg:block">Ausblenden</span>
      </button>
    </nav>
  )
}
