import Image from 'next/image';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background px-5 py-12">
      <div className="container-shell grid gap-8 text-sm text-gray md:grid-cols-[1.1fr_0.8fr_1.1fr] md:items-start">
        <div className="flex items-center gap-3">
          <Image src="/allied-logo-mark.png" alt="Allied Institute" width={44} height={44} className="h-11 w-11 object-contain" />
          <div>
            <p className="font-bold text-white">Allied Institute</p>
            <p>Building Futures Since 2001</p>
          </div>
        </div>
        <nav aria-label="Footer navigation" className="grid gap-2">
          <a href="#courses" className="transition hover:text-accentGold">Courses</a>
          <a href="#scholarship" className="transition hover:text-accentGold">Scholarship Test</a>
          <a href="#branches" className="transition hover:text-accentGold">Branches</a>
          <a href="#contact" className="transition hover:text-accentGold">Admission Enquiry</a>
        </nav>
        <address className="not-italic leading-7">
          <p>Ahmedabad, Gujarat</p>
          <a href="tel:916352165344" className="block transition hover:text-accentGold">+91 63521 65344</a>
          <a href="https://wa.me/916352165344" className="block transition hover:text-accentGold">WhatsApp Admission Team</a>
        </address>
        <p className="border-t border-white/10 pt-6 md:col-span-3">© 2026 Allied Institute. The Future of Learning.</p>
      </div>
    </footer>
  );
}
