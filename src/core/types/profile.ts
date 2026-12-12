import type { LocalizedText } from './i18n';

export type SocialPlatform = 'github' | 'linkedin' | 'email';

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  url: string;
  username: string;
}

export interface ProfileFact {
  label: LocalizedText;
  value: LocalizedText;
}

export interface Profile {
  name: string;
  fullName: string;
  role: LocalizedText;
  headline: LocalizedText;
  intro: LocalizedText;
  about: LocalizedText[];
  facts: ProfileFact[];
  email: string;
  stackStrip: string[];
  socialLinks: SocialLink[];
}
