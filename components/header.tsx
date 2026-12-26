import { Wordmark } from '@/components/brand'
import { HeaderClient } from '@/components/header-client'
import { SleepyDog } from '@/components/dog-illustrations'
export function Header() {
  return (
    <HeaderClient
      menuDog={
        <SleepyDog className="mx-auto hidden h-20 shrink-0 [@media(min-height:48rem)]:block" />
      }
    >
      <Wordmark />
    </HeaderClient>
  )
}
