import Image from 'next/image';
import { ArrowRight, GraduationCap, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FadeUp } from '@/components/fade-up';
import { FuturisticBackground } from '@/components/futuristic-background';
import { GlassCard } from '@/components/glass-card';

export function Hero() {
  return (
    <section id="home" className="relative isolate min-h-screen overflow-hidden pt-28">
      <FuturisticBackground />
      <div className="container-shell grid min-h-[calc(100vh-7rem)] items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <FadeUp>
            <p className="text-xs font-extrabold uppercase tracking-[0.34em] text-accentGold">
              Building Futures Since 2001
            </p>
          </FadeUp>

          <FadeUp delay={0.08}>
            <h1 className="gold-shimmer mt-6 max-w-5xl font-display text-5xl font-semibold leading-[0.95] md:text-7xl lg:text-8xl">
              Tomorrow&apos;s Success Starts Today.
            </h1>
          </FadeUp>

          <FadeUp delay={0.16}>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-gray md:text-xl">
              Ahmedabad&apos;s trusted coaching institute for Class 6 to 12, Science and Commerce.
            </p>
          </FadeUp>

          <FadeUp delay={0.24}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg">
                <a href="#contact">
                  Book Free Demo <ArrowRight size={18} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#courses">Explore Courses</a>
              </Button>
            </div>
          </FadeUp>
        </div>

        <FadeUp delay={0.18}>
          <GlassCard className="p-6 md:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-gray">Theme</p>
                <h2 className="mt-2 text-2xl font-bold text-accentGold">The Future of Learning</h2>
              </div>
              <Sparkles className="text-gold" size={34} />
            </div>

            <div className="relative mt-8 overflow-hidden rounded-3xl border border-white/10 bg-black/50 p-8">
              <div className="absolute inset-0 bg-future-grid bg-[length:44px_44px] opacity-20" />
              <div className="relative z-10 mx-auto flex max-w-xs justify-center">
                <Image
                  src="/allied-logo-full.png"
                  alt="Allied Institute"
                  width={420}
                  height={394}
                  priority
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {['Class 6-12', 'Science', 'Commerce'].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <GraduationCap className="mb-3 text-gold" size={22} />
                  <p className="font-semibold text-white">{item}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </FadeUp>
      </div>
    </section>
  );
}
