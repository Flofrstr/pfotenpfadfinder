import Image from 'next/image'
import { ProfileLink } from '@/components/profile-page'
import michelle from '@/public/ueber_mich_michelle-plus-hunde.jpeg'

const portraitSizes =
  'auto, (min-width: 1220px) 455px, (min-width: 640px) 38vw, (min-width: 520px) 444px, 88vw'
const portraitSources = [256, 320, 384, 480, michelle.width]
  .map(
    width =>
      `/.netlify/images?url=${encodeURIComponent(michelle.src)}&w=${width}&fm=avif&q=50 ${width}w`,
  )
  .join(', ')

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-grass">
      <div className="relative container grid max-w-[76.25rem] items-center gap-y-6 py-[clamp(3rem,5vw,5rem)] before:absolute before:inset-x-[6%] before:top-0 before:h-px before:bg-foreground/15 sm:grid-cols-[43%_1fr] sm:gap-x-[6%]">
        <picture className="relative mx-auto block aspect-square w-full border-[6px] border-paper max-sm:max-w-[28.5rem]">
          {process.env.NETLIFY === 'true' && (
            <source type="image/avif" srcSet={portraitSources} sizes={portraitSizes} />
          )}
          <Image
            src={michelle}
            placeholder="blur"
            alt="Michelle mit drei Hunden im Wald"
            fill
            sizes={portraitSizes}
            fetchPriority="low"
            className="object-cover object-[50%_56%]"
          />
        </picture>
        <div>
          <h2 id="about-title" className="section-title">
            Über mich
          </h2>
          <p className="my-3.5 leading-[1.76] font-medium text-pretty">
            Ich bin Michelle, 25 Jahre alt und Gründerin von Pfotenpfadfinder. In Gevelsberg betreue
            ich höchstens drei Hunde gleichzeitig. Bevor dein Hund zum ersten Mal bei mir bleibt,
            lernen wir uns bei einer gemeinsamen Gassirunde kennen.
          </p>
          <div className="flex flex-wrap items-center gap-x-7">
            <ProfileLink page="qualifikationen" />
            <ProfileLink page="geschichte" />
          </div>
        </div>
      </div>
    </section>
  )
}
