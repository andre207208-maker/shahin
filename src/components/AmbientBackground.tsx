export function AmbientBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050507]"
      aria-hidden="true"
    >
      {/* Top champagne gold atmospheric glow */}
      <div
        className="animate-aura-slow absolute -top-[22%] left-1/2 h-[540px] w-[540px] -translate-x-1/2 rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.20) 0%, rgba(180,136,28,0.08) 45%, transparent 72%)',
        }}
      />

      {/* Secondary gold/charcoal nebula */}
      <div
        className="animate-aura-reverse absolute -bottom-[20%] right-[-10%] h-[460px] w-[460px] rounded-full blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.12) 0%, rgba(39,39,42,0.22) 50%, transparent 74%)',
        }}
      />

      {/* Cinematic diagonal CSS fallback light rays */}
      <div
        className="absolute -top-[25%] left-[12%] h-[140%] w-[280px] rotate-[-22deg] opacity-[0.06]"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(246,226,156,0.85), transparent)',
        }}
      />
      <div
        className="absolute -top-[25%] right-[14%] h-[140%] w-[240px] rotate-[20deg] opacity-[0.045]"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(212,175,55,0.85), transparent)',
        }}
      />

      {/* Subtle architectural perspective grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,175,55,0.5) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at center, black 35%, transparent 80%)',
        }}
      />
    </div>
  );
}
