import type { SocialPlatformId } from '../data/profile';

interface IconProps {
  className?: string;
}

export function FacebookIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14c-.3-.04-1.31-.14-2.49-.14-2.46 0-4.15 1.5-4.15 4.26v2.34H7.35v3.2h2.8V22h3.35Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.5" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.35" cy="6.65" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ThreadsIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.17 11.16c-.1-.05-.2-.1-.31-.14-.18-2.66-1.63-4.19-4.12-4.21h-.04c-1.48 0-2.71.63-3.48 1.77l1.39.95c.58-.88 1.49-1.06 2.11-1.06h.03c.82.01 1.44.24 1.84.71.29.34.49.81.59 1.41-.73-.12-1.52-.16-2.36-.11-2.37.14-3.89 1.52-3.79 3.44.05.97.54 1.81 1.37 2.36.7.46 1.61.69 2.55.64 1.24-.07 2.22-.54 2.9-1.41.52-.66.85-1.51.99-2.58.6.36 1.04.84 1.28 1.41.42.98.44 2.59-.86 3.89-1.15 1.15-2.53 1.64-4.62 1.66-2.31-.02-4.06-.76-5.2-2.2-1.07-1.35-1.62-3.27-1.64-5.7.02-2.43.57-4.35 1.64-5.7 1.14-1.44 2.89-2.18 5.2-2.2 2.33.02 4.1.77 5.27 2.23.58.72 1.01 1.62 1.29 2.67l1.62-.43c-.33-1.28-.86-2.38-1.59-3.29C17.27 3.01 15.08 2.09 12.23 2.07h-.02c-2.83.02-5 .94-6.47 2.74-1.31 1.65-1.99 3.96-2.01 6.86v.02c.02 2.9.7 5.21 2.01 6.86 1.47 1.8 3.64 2.72 6.47 2.74h.02c2.52-.02 4.3-.68 5.78-2.16 1.91-1.91 1.86-4.29 1.23-5.77-.45-1.05-1.3-1.9-2.47-2.44Zm-4.06 4.02c-1.04.06-2.12-.41-2.18-1.41-.04-.74.53-1.57 2.24-1.67.2-.01.39-.02.58-.02.63 0 1.22.06 1.75.18-.2 2.48-1.36 2.86-2.39 2.92Z" />
    </svg>
  );
}

export function TikTokIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.13V9.4a6.33 6.33 0 0 0-.86-.06A6.34 6.34 0 0 0 3.14 15.68 6.34 6.34 0 0 0 9.48 22a6.34 6.34 0 0 0 6.34-6.34V8.76a8.26 8.26 0 0 0 4.77 1.52V6.84c-.34 0-.67-.05-1-.15Z" />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.76 14.07c-.24.68-1.39 1.29-1.95 1.37-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.02-1.31-4.99-4.37-5.14-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41 0 .58.01.19.01.44-.07.69.52.24.59.84 2.05.91 2.2.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.37 2.45 1.52.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.77.84 2.07.99.3.15.51.23.58.35.08.13.08.73-.16 1.41Z" />
    </svg>
  );
}

export function VerifiedSealIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2.25 14.35 4.02l2.92-.27 1.1 2.72 2.72 1.1-.27 2.92L22.59 12.84l-1.77 2.35.27 2.92-2.72 1.1-1.1 2.72-2.92-.27L12 23.43l-2.35-1.77-2.92.27-1.1-2.72-2.72-1.1.27-2.92-1.77-2.35 1.77-2.35-.27-2.92 2.72-1.1 1.1-2.72 2.92.27L12 2.25Z"
        fill="url(#sealGold)"
      />
      <path
        d="m9.2 12.95 1.95 1.95 4.2-4.4"
        stroke="#09090B"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="sealGold" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F7E5A3" />
          <stop offset="0.55" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#A67E1C" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function PlatformIcon({
  platform,
  className,
}: {
  platform: SocialPlatformId;
  className?: string;
}) {
  switch (platform) {
    case 'facebook':
      return <FacebookIcon className={className} />;
    case 'instagram':
      return <InstagramIcon className={className} />;
    case 'threads':
      return <ThreadsIcon className={className} />;
    case 'tiktok':
      return <TikTokIcon className={className} />;
    case 'whatsapp':
      return <WhatsAppIcon className={className} />;
  }
}
