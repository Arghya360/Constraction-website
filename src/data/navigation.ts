import { NavItem } from '@/types';

export const MAIN_NAV_ITEMS: NavItem[] = [
  {
    id: '12646',
    label: 'Home',
    href: '/',
    isCurrent: true,
  },
  {
    id: '12617',
    label: 'Services',
    href: '/services',
    children: [
      { id: '12730', label: 'Single Service', href: 'https://demo.modeltheme.com/rebarra/service/new-builds/' },
    ],
  },
  {
    id: '12618',
    label: 'Projects',
    href: '/portfolio',
    children: [
      { id: '12745', label: 'Single Project', href: 'https://demo.modeltheme.com/rebarra/portfolio/pier-9-lofts-conversion/' },
    ],
  },
  {
    id: '12619',
    label: 'Company',
    href: '#',
    children: [
      { id: '12620', label: 'About us', href: 'https://demo.modeltheme.com/rebarra/about/' },
      { id: '12621', label: 'Our team', href: 'https://demo.modeltheme.com/rebarra/our-team/' },
      { id: '12767', label: 'Our jobs', href: 'https://demo.modeltheme.com/rebarra/our-jobs/' },
      { id: '12622', label: 'Pricing', href: 'https://demo.modeltheme.com/rebarra/pricing-plans/' },
      { id: '12623', label: 'FAQ', href: 'https://demo.modeltheme.com/rebarra/faq/' },
      { id: '12799', label: 'Shop', href: 'https://demo.modeltheme.com/rebarra/shop/' },
    ],
  },
  {
    id: '12624',
    label: 'News',
    href: 'https://demo.modeltheme.com/rebarra/blog/',
  },
  {
    id: '12625',
    label: 'Contact',
    href: '/contact',
  },
];
