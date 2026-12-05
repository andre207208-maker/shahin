export type SocialPlatformId =
  | 'facebook'
  | 'instagram'
  | 'threads'
  | 'tiktok'
  | 'whatsapp';

export interface SocialLinkItem {
  id: SocialPlatformId;
  name: string;
  subtitle: string;
  url: string;
  isFeatured?: boolean;
}

export const PROFILE_DATA = {
  name: 'Shahin Alam',
  initials: 'SA',
  username: '@shahin_alam_2528',
  introduction: 'Welcome to my digital world.',
  avatarUrl: '/assets/aistudio/IMG_20250911_000339_da2c0ed3.jpg',
  websiteUrl: 'https://shahin026.netlify.app/',
  shareTitle: 'Shahin Alam - Personal Profile',
  shareText: 'Check out my personal profile and social media links!',
} as const;

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'facebook',
    name: 'Facebook',
    subtitle: 'Connect & updates',
    url: 'https://www.facebook.com/share/1CVdwVDCPM/',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    subtitle: '@shahin_alam_2528',
    url: 'https://www.instagram.com/shahin_alam_2528?evlk=MW92cHJ4dDZzYjgwbw==',
  },
  {
    id: 'threads',
    name: 'Threads',
    subtitle: 'Daily thoughts & notes',
    url: 'https://www.threads.com/@shahin_alam_2528',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    subtitle: '@shahin__2528',
    url: 'https://www.tiktok.com/@shahin__2528?_r=1&_t=ZS-9By89IL2aPt',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    subtitle: 'Direct chat & inquiries',
    url: 'https://wa.me/qr/O2IJ7TO2HPN6O1?s=v',
    isFeatured: true,
  },
];
