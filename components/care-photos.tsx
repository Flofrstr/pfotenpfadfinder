import { PhotoCollage } from '@/components/photo-viewer'
import pause from '@/public/pfoten/pause.webp'
import sonne from '@/public/pfoten/sonne.webp'
import waldtrio from '@/public/pfoten/waldtrio.webp'
import freunde from '@/public/pfoten/wiesenfreunde.webp'
import spiel from '@/public/pfoten/wiesenlauf.webp'

const photos = [
  {
    image: pause,
    alt: 'Zwei Hunde dösen zusammen in einem Körbchen.',
    frame: 'left-[6%] top-[3%] h-[51%] w-[47%] -rotate-4',
    position: 'object-[50%_64%]',
  },
  {
    image: sonne,
    alt: 'Ein schwarzer und ein goldbrauner Hund liegen in der Sonne auf der Terrasse.',
    frame: 'right-[6%] top-[1%] h-[51%] w-[44%] rotate-3',
    position: 'object-[50%_53%]',
  },
  {
    image: waldtrio,
    alt: 'Drei Hunde machen auf einem Waldweg Pause.',
    frame: 'left-0 bottom-[2%] h-[48%] w-[39%] rotate-2',
    position: 'object-center',
  },
  {
    image: freunde,
    sizes: '(min-width: 1440px) 185px, (min-width: 768px) 12vw, (min-width: 540px) 132px, 24vw',
    alt: 'Ein weißer Hund mit lockigem Fell und ein Hund mit Stehohren schauen von der Wiese aus nach oben.',
    frame: 'left-[35%] bottom-0 z-10 h-[55%] w-[29%] -rotate-3',
    position: 'object-center',
  },
  {
    image: spiel,
    alt: 'Ein brauner und ein weißer Hund flitzen über die Wiese.',
    frame: 'right-0 bottom-[1%] h-[49%] w-[40%] rotate-3',
    position: 'object-center',
  },
]

export function CarePhotos() {
  return (
    <PhotoCollage
      photos={photos}
      className="aspect-[1.48] [&_button]:rounded-sm [&_img]:rounded-xs"
      eager
      sizes="(min-width: 1440px) 308px, (min-width: 1024px) 20vw, (min-width: 768px) 17vw, (min-width: 540px) 220px, 42vw"
    />
  )
}
