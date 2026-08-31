export interface AboutEntry {
  title: string;
  body: string;
}

export interface HeadersData {
  all: AboutEntry;
  blog: AboutEntry;
  categories: AboutEntry;
  description: AboutEntry;
  career: AboutEntry;
  about: AboutEntry;
}

export interface CategoryEntry {
  title: string;
  description: string;
  logoLight: string;
  logoDark: string;
}

export type CategoryData = {
  [key: string]: CategoryEntry;
};

export interface EducationEntry {
  id: string;
  institution: string;
  url: string;
  area: string;
  studyType: string;
  graduationDate: string;
  logo: string;
  logoDark: string;
}

export interface CertificateEntry {
  id: string;
  name: string;
  issuer: string;
  url: string;
  issuerDate: string;
  logo: string;
  logoDark: string;
}

export interface ExperienceEntry {
  startDate: string;
  endDate: string | null;
  position: string;
  name: string;
  url?: string;
  location?: string;
  location_type?: string;
  summary?: string;
  responsibilities?: string[];
  achievements?: string[];
  skills?: string[];
}

export interface ProjectEntry {
  name: string;
  description: string;
  source: string;
  highlights: string[];
  isActive?: boolean;
}

export interface SkillEntry {
  title: string;
  icon: string;
  level: number;
}

export interface FocusEntry {
  label: string;
  title: string;
  author?: string;
  icon?: string;
  iconBg?: string;
  iconColor?: string;
  image?: string;
  logo?: string;
  logoLight?: string;
  logoDark?: string;
  url?: string;
}

export interface GearItem {
  name: string;
  url?: string;
}

export interface GearEntry {
  category: string;
  icon?: string;
  color?: string;
  items: GearItem[];
}

export interface HobbyEntry {
  title: string;
  description: string;
  icon?: string;
  url?: string;
  image?: string;
}

export interface TravelEntry {
  name: string;
  x: number;
  y: number;
  postUrl: string;
}
