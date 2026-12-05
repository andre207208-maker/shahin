import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { SocialLinkItem, SocialPlatformId } from '../data/profile';
import { PlatformIcon } from './SocialIcons';

interface SocialLinkButtonProps {
  link: SocialLinkItem;
  index: number;
}

const PLATFORM_ICON_STYLES: Record<SocialPlatformId, string> = {
  facebook:
    'bg-[#1877F2]/18 text-[#68a8ff] border-[#1877F2]/35 shadow-[inset_0_1px_0_rgba(104,168,255,0.28)] group-hover:bg-[#1877F2]/28 group-hover:border-[#1877F2]/60',
  instagram:
    'bg-gradient-to-br from-[#f58529]/22 via-[#dd2a7b]/22 to-[#8134af]/22 text-[#f59ec4] border-[#dd2a7b]/35 shadow-[inset_0_1px_0_rgba(245,158,196,0.28)] group-hover:border-[#dd2a7b]/60',
  threads:
    'bg-white/[0.09] text-zinc-100 border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] group-hover:bg-white/[0.15] group-hover:border-white/35',
  tiktok:
    'bg-white/[0.08] text-zinc-100 border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] group-hover:border-[#d4af37]/50 group-hover:text-[#f6e29c]',
  whatsapp:
    'bg-[#25D366]/22 text-[#4ade80] border-[#25D366]/45 shadow-[inset_0_1px_0_rgba(134,239,172,0.35)] group-hover:bg-[#25D366]/32 group-hover:border-[#4ade80]/75',
};

export function SocialLinkButton({ link, index }: SocialLinkButtonProps) {
  const isFeatured = Boolean(link.isFeatured);

  return (
    <motion.a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${link.name} profile (opens in new tab)`}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.42,
        delay: 0.22 + index * 0.055,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -3, scale: 1.012 }}
      whileTap={{ y: 2, scale: 0.982 }}
      style={{ transform: 'translateZ(20px)' }}
      className={
        isFeatured
          ? 'luxury-3d-whatsapp group relative flex min-h-[56px] w-full min-w-0 items-center justify-between gap-3 overflow-hidden rounded-2xl border border-emerald-400/40 px-3.5 py-2.5 text-left transition-all duration-150 hover:border-emerald-300/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:min-h-[60px] sm:gap-3.5 sm:px-4 sm:py-3'
          : 'luxury-3d-slab group relative flex min-h-[56px] w-full min-w-0 items-center justify-between gap-3 overflow-hidden rounded-2xl border border-white/[0.11] px-3.5 py-2.5 text-left transition-all duration-150 hover:border-[#d4af37]/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] sm:min-h-[60px] sm:gap-3.5 sm:px-4 sm:py-3'
      }
    >
      {/* Specular glass glint sweep on hover */}
      <span
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.10] to-transparent opacity-0 transition-all duration-500 group-hover:left-[120%] group-hover:opacity-100"
        aria-hidden="true"
      />

      {/* Top metallic edge highlight */}
      <span
        className={
          isFeatured
            ? 'pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/60 to-transparent opacity-80 transition-opacity duration-150 group-hover:opacity-100'
            : 'pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-[#f6e29c]/45 to-transparent opacity-30 transition-opacity duration-150 group-hover:opacity-100'
        }
        aria-hidden="true"
      />

      <div className="relative z-10 flex min-w-0 flex-1 items-center gap-3 sm:gap-3.5">
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-150 group-hover:scale-105 sm:h-11 sm:w-11 ${PLATFORM_ICON_STYLES[link.id]}`}
        >
          <PlatformIcon platform={link.id} className="h-[19px] w-[19px]" />
        </span>

        <div className="min-w-0 flex-1">
          <span
            className={`block truncate text-[15px] font-semibold tracking-tight sm:text-[15.5px] ${
              isFeatured
                ? 'text-emerald-50 group-hover:text-white'
                : 'text-zinc-100 group-hover:text-white'
            }`}
          >
            {link.name}
          </span>
          <span
            className={`block truncate text-xs ${
              isFeatured
                ? 'text-emerald-200/80'
                : 'text-zinc-400 transition-colors duration-150 group-hover:text-zinc-300'
            }`}
          >
            {link.subtitle}
          </span>
        </div>
      </div>

      <span
        className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-150 ${
          isFeatured
            ? 'text-emerald-300/85 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-200'
            : 'text-zinc-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#f3dc99]'
        }`}
        aria-hidden="true"
      >
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </motion.a>
  );
}
