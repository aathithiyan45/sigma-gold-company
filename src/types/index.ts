export type GoldPurity = '24K' | '22K' | '18K';

export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  youtube?: string;
  linkedin?: string;
}

export interface OfficeAddress {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface BusinessHours {
  days: string;
  hours: string;
  note?: string;
}

export interface CompanyConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  email: string;
  address: OfficeAddress;
  businessHours: BusinessHours[];
  socialLinks: SocialLinks;
  websiteUrl?: string;
  logoPath: string;
  hasVerifiedContactInfo: boolean;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface GoldRateEntry {
  purity: GoldPurity;
  label: string;
  ratePerGramInr: number | null;
  note: string;
}

export interface GoldRateTable {
  sourceNotice: string;
  lastUpdatedLabel: string;
  entries: GoldRateEntry[];
}

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  iconName: string;
}

export interface BranchLocation {
  id: string;
  name: string;
  city: string;
  address: string;
  phoneDisplay: string;
  hours: string;
  mapUrl?: string;
  isPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
