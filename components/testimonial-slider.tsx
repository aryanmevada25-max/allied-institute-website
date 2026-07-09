'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useEffect, useState } from 'react';
import { GlassCard } from '@/components/glass-card';

type Testimonial = {
  name: string;
  text: string;
};

type TestimonialSliderProps = {
  testimonials: Testimonial[];
};

export function TestimonialSlider({ testimonials }: TestimonialSliderProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % testimonials.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [testimonials.length]);

  const current = testimonials[active];

  const goTo = (next: number) => {
    setActive((next + testimonials.length) % testimonials.length);
  };

  return (
    <GlassCard className="relative overflow-hidden p-6 md:p-8">
      <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-transparent" />
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.name}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <Quote className="text-gold" size={34} />
            <p className="mt-7 max-w-3xl text-xl leading-9 text-gray md:text-2xl">&ldquo;{current.text}&rdquo;</p>
            <p className="mt-8 text-lg font-bold text-accentGold">{current.name}</p>
            <p className="text-xs uppercase tracking-[0.22em] text-gray">Allied Student</p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex gap-2">
            {testimonials.map((item, index) => (
              <button
                key={item.name}
                aria-label={`Show testimonial from ${item.name}`}
                onClick={() => setActive(index)}
                className={`h-2.5 rounded-full transition-all ${
                  active === index ? 'w-9 bg-gold' : 'w-2.5 bg-white/25 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
          <div className="flex gap-3">
            <button
              aria-label="Previous testimonial"
              onClick={() => goTo(active - 1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-white transition hover:border-gold/50 hover:text-accentGold"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              aria-label="Next testimonial"
              onClick={() => goTo(active + 1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-white transition hover:border-gold/50 hover:text-accentGold"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
