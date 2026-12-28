'use client'

import { Button } from '@/components/ui/button'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { ResponsiveImage } from '@/components/responsive-image'
import type { StaticImageData } from 'next/image'
import { useState } from 'react'

interface Testimonial {
  quote: string
  name: string
  designation: string
  src: StaticImageData
  alt: string
}

export function AnimatedTestimonials({ testimonials }: { testimonials: Testimonial[] }) {
  const [index, setIndex] = useState(0)
  const { name, designation, src, quote, alt } = testimonials[index]
  return (
    <div className="mx-auto max-w-5xl">
      <div className="grid items-start gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-16">
        <div className="print relative mx-auto w-[70%] max-w-[19rem] -rotate-[4deg] self-center p-3 pb-2 md:w-full">
          <div className="relative aspect-square">
            <ResponsiveImage
              key={src.src}
              src={src}
              placeholder="blur"
              alt={alt}
              fill
              sizes="auto, 300px"
              className="object-cover"
            />
          </div>
          <span className="tape tape-check" aria-hidden="true" />
          <p className="pt-2 text-center font-note text-3xl font-bold">{name}</p>
        </div>
        <div className="md:pt-5">
          <div
            role="group"
            aria-label="Kundenstimmen"
            className="mb-6 flex items-center justify-center gap-4 md:justify-start"
          >
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="text-lg"
              aria-label="Vorheriges Testimonial"
              onClick={() => setIndex((index + testimonials.length - 1) % testimonials.length)}
            >
              <ArrowLeft aria-hidden="true" />
            </Button>
            <span className="font-note text-2xl font-bold tabular-nums">
              {index + 1} / {testimonials.length}
            </span>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="text-lg"
              aria-label="Nächstes Testimonial"
              onClick={() => setIndex((index + 1) % testimonials.length)}
            >
              <ArrowRight aria-hidden="true" />
            </Button>
          </div>
          <figure aria-live="polite" aria-atomic="true">
            <blockquote className="leading-[1.8] text-pretty lg:text-lg">„{quote}“</blockquote>
            <figcaption className="mt-5 -rotate-2 font-note text-3xl font-bold text-fern">
              {designation}
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  )
}
