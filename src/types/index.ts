export interface NavItem {
  id: string;
  label: string;
  href: string;
  isCurrent?: boolean;
  children?: NavItem[];
}

export interface HeroFact {
  value: string;
  label: string;
}

export interface HeroSlide {
  id: string;
  tabLabel: string;
  tabMeta: string;
  photo: string;
  blueprint: string;
  alt: string;
  chip: string;
  title: string;
  titleAs?: 'h1' | 'h2';
  lead: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  facts: HeroFact[];
  projectLink: { label: string; href: string };
}

export interface StatCardItem {
  value: string;
  label: string;
  note: string;
  href?: string;
}

export interface CraneBayItem {
  number: string;
  tag: string;
  title: string;
  description: string;
  meta: string[];
  toolImage: string;
  toolAlt: string;
  href: string;
  linkLabel: string;
}

export interface ServiceCardItem {
  number: string;
  title: string;
  description: string;
  items: string[];
  image: string;
  imageAlt: string;
  href: string;
  linkLabel: string;
}

export interface ProjectItem {
  category: string;
  location: string;
  status?: string;
  title: string;
  summary?: string;
  stats?: string[];
  image: string;
  imageAlt: string;
  href: string;
  featured?: boolean;
}

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
  details: string[];
  image: string;
  imageAlt: string;
}

export interface TeamMemberItem {
  name: string;
  role: string;
  experience: string;
  bio: string;
  image: string;
  imageAlt: string;
  profileHref: string;
  phone?: string;
  email: string;
}

export interface JobItem {
  title: string;
  categories: string[];
  categoryLabel: string;
  location: string;
  type: string;
  pay: string;
  summary: string;
  href: string;
}

export interface ReviewItem {
  clientName: string;
  clientMeta: string;
  avatar: string;
  projectTitle: string;
  projectLocation: string;
  quote: string;
  specs: { label: string; value: string }[];
  verifiedLabel: string;
}

export interface BlogPostItem {
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  href: string;
  featured?: boolean;
}
