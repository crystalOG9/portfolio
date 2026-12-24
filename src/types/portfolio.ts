/**
 * Portfolio Data & Content Type Definitions
 * Warm Editorial Rebuild
 *
 * Central schema decoupled from presentation components.
 */

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  twitter?: string;
  instagram?: string;
  email?: string;
  [key: string]: string | undefined;
}

export interface InkThemeOption {
  id: "blue-black" | "forest" | "sepia" | "burgundy";
  label: string;
  ink: string;
  inkDeep: string;
  muted: string;
  subtle: string;
  line: string;
  lineStrong: string;
  paperLine: string;
  accent: string;
}

export interface PersonalInfo {
  name: string;
  displayName: string;
  eyebrow: string;
  scriptGreeting: string;
  headlinePrefix: string;
  headlineEmphasis: string;
  headlineSuffix: string;
  role: string;
  currentRole: string;
  lede: string;
  aboutHeadline: string;
  bio: string[];
  interests: string[];
  statusText: string;
  location: string;
  email: string;
  availableForWork: boolean;
  socials: SocialLinks;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface CapabilityGroup {
  id: string;
  number: string;
  title: string;
  summary: string;
  skills: string[];
}

export interface ProcessStage {
  id: string;
  number: string;
  label: string;
  title: string;
  description: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  highlights: string[];
}

export interface LabExperimentMeta {
  id: "gravity" | "spring" | "solids";
  number: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
}

export interface ContactConfig {
  scriptEyebrow: string;
  headline: string;
  emailLabel: string;
  locationLabel: string;
  socialLabel: string;
  signoff: string;
  sealMonogram: string;
}

export interface SeoConfig {
  title: string;
  description: string;
  url: string;
  siteName: string;
  locale: string;
}

export interface FeatureFlags {
  ENABLE_DRAFTING_STUDY: boolean;
  ENABLE_INK_SWITCHER: boolean;
  ENABLE_DOODLE_MODE: boolean;
  ENABLE_SMOOTH_SCROLL: boolean;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  linkLabel?: string;
  liveUrl?: string;
}

export interface PortfolioConfig {
  personal: PersonalInfo;
  navigation: NavItem[];
  inkThemes: InkThemeOption[];
  capabilities: CapabilityGroup[];
  process: ProcessStage[];
  projects: ProjectItem[];
  lab: LabExperimentMeta[];
  education: EducationItem[];
  contact: ContactConfig;
  features: FeatureFlags;
  seo: SeoConfig;
}
