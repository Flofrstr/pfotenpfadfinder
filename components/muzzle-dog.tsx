import Image from 'next/image'

interface MuzzleDogProps {
  className?: string
}

export function MuzzleDog({ className }: MuzzleDogProps) {
  return (
    <Image
      alt=""
      src="/pfadfinder-maulkorb.svg"
      width={500}
      height={360}
      unoptimized
      className={className}
    />
  )
}
