'use client';

import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Why Allied', href: '#why' },
  { label: 'Results', href: '#results' },
  { label: 'Scholarship', href: '#scholarship' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Branches', href: '#branches' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition duration-300',
        scrolled
          ? 'border-gold/20 bg-background/82 shadow-[0_18px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl'
          : 'border-white/10 bg-background/55 backdrop-blur-xl',
      )}
    >
      <nav className="container-shell flex h-20 items-center justify-between">
        <a href="#home" className="flex items-center gap-3" aria-label="Allied Institute home">
          <Image src="/allied-logo-mark.png" alt="Allied Institute" width={56} height={56} className="h-12 w-12 object-contain" />
          <div className="leading-tight">
            <p className="text-sm font-extrabold uppercase tracking-[0.28em] text-accentGold">Allied</p>
            <p className="text-xs text-gray">Institute</p>
          </div>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <Button asChild>
            <a href="#contact">Book Free Demo</a>
          </Button>
        </div>

        <button
          className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {open ? (
        <div id="mobile-navigation" className="border-t border-white/10 bg-background/95 px-5 py-4 backdrop-blur-2xl lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-gray transition hover:bg-white/[0.05] hover:text-accentGold"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <Button asChild className="mt-2 w-full">
              <a href="#contact" onClick={() => setOpen(false)}>
                Book Free Demo
              </a>
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
