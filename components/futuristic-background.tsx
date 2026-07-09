const symbols = ['π', 'Σ', '√x', 'Δ', 'f(x)', '∞', 'E=mc²', '∫'];

export function FuturisticBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-future-grid bg-[length:72px_72px] opacity-35 [mask-image:radial-gradient(circle_at_center,black,transparent_72%)]" />
      <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-gold/20 blur-3xl animate-pulseGlow" />
      <div className="absolute right-[-8rem] top-28 h-96 w-96 rounded-full bg-accentGold/10 blur-3xl" />
      <div className="absolute bottom-[-10rem] left-[-8rem] h-[30rem] w-[30rem] rounded-full bg-gold/10 blur-3xl" />

      <div className="absolute inset-0">
        {Array.from({ length: 28 }).map((_, index) => (
          <span
            key={index}
            className="absolute h-1 w-1 rounded-full bg-accentGold/70 shadow-[0_0_18px_rgba(255,217,90,0.85)]"
            style={{
              left: `${(index * 37) % 100}%`,
              top: `${(index * 19) % 100}%`,
              opacity: 0.25 + (index % 5) * 0.1,
            }}
          />
        ))}
      </div>

      {symbols.map((symbol, index) => (
        <span
          key={symbol}
          className="absolute animate-float font-display text-xl text-gold/20 md:text-3xl"
          style={{
            left: `${8 + index * 11}%`,
            top: `${18 + ((index * 17) % 56)}%`,
            animationDelay: `${index * 0.55}s`,
          }}
        >
          {symbol}
        </span>
      ))}
    </div>
  );
}
