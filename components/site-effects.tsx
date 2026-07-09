'use client';

import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function SiteEffects() {
  const [progress, setProgress] = useState(0);
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24, mass: 0.4 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX.set(event.clientX - 160);
      mouseY.set(event.clientY - 160);
    };

    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? window.scrollY / scrollable : 0);
    };

    handleScroll();
    if (!prefersReducedMotion) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-80 w-80 rounded-full bg-gold/10 blur-3xl lg:block"
        style={{ x: smoothX, y: smoothY }}
      />
      <div className="fixed inset-x-0 top-0 z-[70] h-1 bg-transparent">
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-gold via-accentGold to-white shadow-[0_0_24px_rgba(244,197,66,0.65)]"
          style={{ scaleX: progress }}
        />
      </div>
      <a
        href="https://wa.me/916352165344?text=I%20want%20to%20book%20a%20free%20demo%20class"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_18px_60px_rgba(37,211,102,0.35)] transition duration-300 hover:-translate-y-1 hover:scale-105"
      >
        <MessageCircle size={25} />
      </a>
    </>
  );
}
