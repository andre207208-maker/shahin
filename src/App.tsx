import { Suspense, lazy, useState } from 'react';
import { AmbientBackground } from './components/AmbientBackground';
import { ProfileHeader } from './components/ProfileHeader';
import { SocialLinkButton } from './components/SocialLinkButton';
import { ProfileActions } from './components/ProfileActions';
import { SOCIAL_LINKS } from './data/profile';

const Scene3DBackground = lazy(() => import('./components/Scene3DBackground'));

export default function App() {
  const [useCssFallback, setUseCssFallback] = useState(false);

  return (
    <div className="page-safe-shell relative flex w-full flex-col items-center justify-center overflow-x-clip">
      {/* Lazy-loaded Three.js 3D background (fixed, inset-0, z-0, pointer-events-none) */}
      {!useCssFallback ? (
        <Suspense fallback={<AmbientBackground />}>
          <Scene3DBackground
            onFallbackRequired={() => setUseCssFallback(true)}
          />
        </Suspense>
      ) : (
        <AmbientBackground />
      )}

      {/* Subtle desktop architectural framing (non-interactive) */}
      <div
        className="pointer-events-none fixed inset-6 z-[1] hidden rounded-[32px] border border-[#d4af37]/[0.08] lg:block"
        aria-hidden="true"
      />

      {/* Completely STATIC & FIXED-POSITION Profile Card above 3D background */}
      <main className="identity-card-shell luxury-static-glass-card pointer-events-auto relative z-10 w-full max-w-[460px] rounded-[28px] border border-[#d4af37]/25 px-5 py-6">
        {/* Delicate top champagne gold hairline edge */}
        <div
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#f6e29c]/75 to-transparent"
          aria-hidden="true"
        />

        <div className="identity-card-grid relative z-10">
          {/* Profile identity column */}
          <div className="min-w-0">
            <ProfileHeader />

            {/* Subtle hairline divider on mobile/tablet portrait only */}
            <div
              className="portrait-only-divider my-4 h-px w-full bg-gradient-to-r from-transparent via-white/[0.10] to-transparent sm:my-5 lg:hidden"
              aria-hidden="true"
            />
          </div>

          {/* Links & quick actions column */}
          <div className="flex min-w-0 flex-col gap-3.5 sm:gap-4">
            <nav
              aria-label="Social media profiles"
              className="pointer-events-auto flex flex-col gap-2.5 sm:gap-3"
            >
              {SOCIAL_LINKS.map((link) => (
                <SocialLinkButton key={link.id} link={link} />
              ))}
            </nav>

            <ProfileActions />
          </div>
        </div>

        {/* Stylish footer */}
        <footer className="relative z-10 mt-5 flex items-center justify-center border-t border-white/[0.07] pt-4 text-center sm:mt-6 lg:mt-7">
          <p className="text-xs tracking-wide text-zinc-400">
            Made with{' '}
            <span className="inline-block text-rose-500" aria-label="love">
              ❤️
            </span>
          </p>
        </footer>
      </main>
    </div>
  );
}
