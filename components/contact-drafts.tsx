'use client'

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { FormName } from '@/components/contact-form-fields'

interface DraftPhoto {
  file: File
  thumbnail: string
}

interface Draft {
  values: Record<string, string>
  photos: Record<string, DraftPhoto | undefined>
  suggestion?: string
  proposed?: string
}

const empty: Draft = { values: {}, photos: {} }
const initial = { contact: empty, maulkorbberatung: empty }
const DraftContext = createContext<{
  drafts: typeof initial
  update: (name: FormName, change: (previous: Draft) => Draft) => void
} | null>(null)

// One in-memory copy per service. Nothing is written to storage or the URL.
export function ContactDrafts({ children }: { children: ReactNode }) {
  const [drafts, setDrafts] = useState(initial)
  const value = useMemo(
    () => ({
      drafts,
      update(name: FormName, change: (previous: Draft) => Draft) {
        setDrafts(previous => ({ ...previous, [name]: change(previous[name]) }))
      },
    }),
    [drafts],
  )
  return <DraftContext.Provider value={value}>{children}</DraftContext.Provider>
}

export function useContactDraft(name: FormName) {
  const context = useContext(DraftContext)
  if (!context) throw new Error('Missing contact draft provider')
  const { drafts, update } = context
  return {
    ...drafts[name],
    setField: (key: string, value: string) => {
      update(name, draft => ({ ...draft, values: { ...draft.values, [key]: value } }))
    },
    setPhoto: (key: string, photo?: DraftPhoto) => {
      update(name, draft => ({ ...draft, photos: { ...draft.photos, [key]: photo } }))
    },
    suggest: (period: string, replace = false) => {
      update(name, draft => {
        const manual = draft.values.zeitraum
        const values = { ...draft.values, anfrageart: 'zeitraum' }
        if (!replace && manual && manual !== draft.suggestion && manual !== period) {
          return { ...draft, values, proposed: period }
        }
        return {
          ...draft,
          suggestion: period,
          proposed: undefined,
          values: { ...values, zeitraum: period },
        }
      })
    },
    clear: () => {
      update(name, () => empty)
    },
  }
}
