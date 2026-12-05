import { useState } from 'react';
import { motion } from 'motion/react';
import { PROFILE_DATA } from '../data/profile';
import { VerifiedSealIcon } from './SocialIcons';

export function ProfileHeader() {
  const [imageError, setImageError] = useState(false);

  return (
    <header className="card-3d-preserve flex flex-col items-center text-center">
      {/* Elevated 3D Golden Portrait Frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, z: 0 }}
        animate={{ opacity: 1, scale: 1, z: 34 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative mb-4 sm:mb-5"
      >
        {/* Ambient 3D gold radial backlight behind portrait */}
        <div
          className="animate-ring-breathe pointer-events-none absolute -inset-4 rounded-full opacity-80 blur-xl"
          style={{
            background:
              'radial-gradient(circle, rgba(246,226,156,0.42) 0%, rgba(212,175,55,0.18) 45%, transparent 72%)',
          }}
          aria-hidden="true"
        />

        {/* Rotating precision orbital gold ring */}
        <div
          className="animate-orbit-spin pointer-events-none absolute -inset-2 rounded-full border border-[#d4af37]/30"
          style={{
            background:
              'conic-gradient(from 0deg, rgba(246,226,156,0.55) 0deg, transparent 70deg, rgba(212,175,55,0.4) 180deg, transparent 250deg, rgba(246,226,156,0.55) 360deg)',
            mask: 'radial-gradient(farthest-side, transparent calc(100% - 1.5px), black calc(100% - 1px))',
            WebkitMask:
              'radial-gradient(farthest-side, transparent calc(100% - 1.5px), black calc(100% - 1px))',
          }}
          aria-hidden="true"
        />

        {/* Sculpted 3D metallic champagne-gold bezel */}
        <div className="relative rounded-full bg-gradient-to-br from-[#fff0b8] via-[#d4af37] to-[#63480d] p-[3px] shadow-[0_18px_42px_-10px_rgba(212,175,55,0.48),0_8px_16px_-4px_rgba(0,0,0,0.9),inset_0_1px_1px_rgba(255,255,255,0.6)]">
          <div className="fluid-avatar-frame relative overflow-hidden rounded-full bg-[#0c0c10] ring-2 ring-[#070709]">
            {!imageError ? (
              <>
                <img
                  src={PROFILE_DATA.avatarUrl}
                  alt={`${PROFILE_DATA.name} portrait`}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-[50%_18%]"
                />
                {/* Soft edge vignette & subtle glass reflection */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_20px_rgba(5,5,7,0.28)]"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 rounded-full opacity-25"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(255,255,255,0.35) 0%, transparent 38%, transparent 100%)',
                  }}
                  aria-hidden="true"
                />
              </>
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#17171d] to-[#0a0a0d]">
                <span className="font-display text-3xl font-semibold tracking-wider text-[#e8ca6f] sm:text-4xl">
                  {PROFILE_DATA.initials}
                </span>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Name & decorative gold seal (elevated in Z-space) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        style={{ transform: 'translateZ(24px)' }}
        className="flex max-w-full items-center justify-center gap-2"
      >
        <h1 className="fluid-profile-name font-display font-semibold tracking-tight text-zinc-50 drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
          {PROFILE_DATA.name}
        </h1>
        <span
          className="inline-flex shrink-0 items-center justify-center drop-shadow-[0_2px_10px_rgba(212,175,55,0.5)]"
          title="Signature profile badge"
        >
          <VerifiedSealIcon className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
        </span>
      </motion.div>

      {/* Username */}
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.13, ease: [0.16, 1, 0.3, 1] }}
        style={{ transform: 'translateZ(18px)' }}
        className="fluid-profile-handle mt-1 font-medium tracking-[0.07em] text-[#e5c158]"
      >
        {PROFILE_DATA.username}
      </motion.p>

      {/* Short introduction */}
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        style={{ transform: 'translateZ(14px)' }}
        className="fluid-profile-intro mt-2 max-w-[26ch] font-normal text-zinc-300 lg:mt-3"
      >
        {PROFILE_DATA.introduction}
      </motion.p>
    </header>
  );
}
