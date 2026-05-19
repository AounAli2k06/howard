import { Reveal, Stagger, StaggerItem } from '@/components/animations/Reveal'
import { AnimatedCounter } from '@/components/animations/Counter'
import { STATS } from '@/lib/constants'

export function StatsSection() {
  return (
    <section className="bg-stone-950 py-14 md:py-18">
      <div className="container-custom">
        <Stagger className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {STATS.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="flex flex-col items-center text-center">
                <p className="font-serif text-4xl md:text-5xl font-light text-gold-400">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.value % 1 !== 0 ? 1 : 0}
                  />
                </p>
                <p className="mt-2 font-sans text-xs font-medium tracking-[0.12em] uppercase text-stone-400">
                  {stat.label}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
