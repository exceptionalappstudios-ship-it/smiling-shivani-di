// Original 21st.dev demo for ParallaxScrollSecond, adapted to this project's image type (reference only).
import { ParallaxScrollSecond } from '@/components/ui/parallax-scroll'
import { moments } from '@/content/site'

export function ParallaxScrollSecondDemo() {
  return <ParallaxScrollSecond images={moments} contained />
}
