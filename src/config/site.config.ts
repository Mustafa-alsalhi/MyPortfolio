import type { SiteConfig } from '../types/portfolio.types';

export const siteConfig: SiteConfig = {
  brandName: 'CodeMSA',
  ownerName: {
    ar: 'مصطفى محمد ياسين صالح',
    en: 'Mustafa Mohammed Yaseen Saleh',
  },
  displayName: 'Mustafa Alsalhi',
  githubUrl: 'https://github.com/Mustafa-alsalhi',
  linkedinUrl: '[LINKEDIN_URL]',
  email: '[EMAIL]',
  phone: '[PHONE_NUMBER]',
  whatsappNumber: '[WHATSAPP_INTERNATIONAL_NUMBER]',
  cvUrl: '[CV_PDF_PATH_OR_URL]',
  siteUrl: '[SITE_DOMAIN]',
  contactEndpoint: '',
};

export function isConfiguredValue(value: string | undefined | null): boolean {
  if (!value) {
    return false;
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return false;
  }
  return !(trimmed.startsWith('[') && trimmed.endsWith(']'));
}
