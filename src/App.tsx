import { Suspense, lazy, useEffect, useState } from 'react';
import {
  MotionConfig,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import { AmbientBackground } from './components/AmbientBackground';
import { ProfileHeader } from './components/ProfileHeader';
import { SocialLinkButton } from './components/SocialLinkButton';
import { ProfileActions } from './components/ProfileActions';
import { SOCIAL_LINKS } from './data/profile';

const Scene3DBackground = lazy(() => import('./components/Scene3DBackground'));

export default function App() {
  const [useCssFallback, setUseCssFallback] = useState(false);

  // Normalized pointer / gyroscope tilt values (-0.5 to 0.5)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 165, damping: 24, mass: 0.75 };
  const smoothX = useSpring(rawX, springConfig);
  const smoothY = useSpring(rawY, springConfig);

  // 3D card tilt angles
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6.5, 6.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6.5, -6.5]);

  // Specular glass reflection spotlight coordinates (%)
  const glareX = useTransform(smoothX, [-0.5, 0.5], ['15%', '85%']);
  const glareY = useTransform(smoothY, [-0.5, 0.5], ['15%', '85%']);
  const glareBackground = useMotionTemplate`radial-gradient(560px circle at ${glareX} ${glareY}, rgba(246, 226, 156, 0.14), rgba(255, 255, 255, 0.04) 42%, transparent 72%)`;

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
      const ny = e.clientY / Math.max(window.innerHeight, 1) - 0.5;
      rawX.set(Math.max(-0.5, Math.min(0.5, nx)));
      rawY.set(Math.max(-0.5, Math.min(0.5, ny)));
    };

    const handlePointerLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };

    const handleDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      const nx = Math.max(-0.5, Math.min(0.5, e.gamma / 50));
      const ny = Math.max(-0.5, Math.min(0.5, (e.beta - 45) / 50));
      rawX.set(nx);
      rawY.set(ny);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    window.addEventListener('deviceorientation', handleDeviceOrientation, {
      passive: true,
    });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('deviceorientation', handleDeviceOrientation);
    };
  }, [rawX, rawY]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="page-safe-shell scene-perspective-stage relative flex w-full flex-col items-center justify-center overflow-x-clip">
        {/* Lazy-loaded Three.js 3D background with automatic CSS fallback */}
        {!useCssFallback ? (
          <Suspense fallback={<AmbientBackground />}>
            <Scene3DBackground
              onFallbackRequired={() => setUseCssFallback(true)}
            />
          </Suspense>
        ) : (
          <AmbientBackground />
        )}

        {/* Subtle desktop architectural framing */}
        <div
          className="pointer-events-none fixed inset-6 z-[1] hidden rounded-[32px] border border-[#d4af37]/[0.08] lg:block"
          aria-hidden="true"
        />

        {/* Floating 3D levitation wrapper */}
        <div className="animate-float-levitate card-3d-preserve relative z-10 flex w-full justify-center">
          <motion.main
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }}
            className="identity-card-shell luxury-3d-glass-card relative w-full max-w-[460px] rounded-[28px] border border-[#d4af37]/25 px-5 py-6"
          >
            {/* Dynamic pointer-following specular glass reflection */}
            <motion.div
              className="pointer-events-none absolute inset-0 rounded-[28px]"
              style={{ background: glareBackground }}
              aria-hidden="true"
            />

            {/* Delicate top champagne gold 3D bevel edge */}
            <div
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#f6e29c]/75 to-transparent"
              aria-hidden="true"
            />

            <div className="identity-card-grid card-3d-preserve relative z-10">
              {/* Profile identity column */}
              <div className="card-3d-preserve min-w-0">
                <ProfileHeader />

                {/* Subtle hairline divider on mobile/tablet portrait only */}
                <div
                  className="portrait-only-divider my-4 h-px w-full bg-gradient-to-r from-transparent via-white/[0.10] to-transparent sm:my-5 lg:hidden"
                  aria-hidden="true"
                />
              </div>

              {/* Links & quick actions column */}
              <div className="card-3d-preserve flex min-w-0 flex-col gap-3.5 sm:gap-4">
                <nav
                  aria-label="Social media profiles"
                  className="card-3d-preserve flex flex-col gap-2.5 sm:gap-3"
                >
                  {SOCIAL_LINKS.map((link, index) => (
                    <SocialLinkButton key={link.id} link={link} index={index} />
                  ))}
                </nav>

                <ProfileActions />
              </div>
            </div>

            {/* Stylish footer */}
            <footer
              style={{ transform: 'translateZ(12px)' }}
              className="relative z-10 mt-5 flex items-center justify-center border-t border-white/[0.07] pt-4 text-center sm:mt-6 lg:mt-7"
            >
              <p className="text-xs tracking-wide text-zinc-400">
                Made with{' '}
                <span className="inline-block text-rose-500" aria-label="love">
                  ❤️
                </span>
              </p>
            </footer>
          </motion.main>
        </div>
      </div>
    </MotionConfig>
  );
}
