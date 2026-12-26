import type { Locale } from '@/lib/i18n';

const en = {
  skip: 'Skip to main content',
  nav: { services: 'Services', solutions: 'Solutions', industries: 'Industries', resources: 'Resources', about: 'About' },
  allServices: 'View all services',
  allIndustries: 'All industries',
  auditCta: 'Request a Visibility Audit',
  bookCta: 'Book a Strategy Call',
  search: 'Search',
  searchHint: 'Search services, industries, guides…',
  menu: 'Open full menu',
  closeMenu: 'Close menu',
  language: 'Language',
  clientAccess: 'Client access',
  frUnavailable: 'Version française de cette page à venir',
};
export type UI = typeof en;
const fr: UI = {
  skip: 'Passer au contenu principal',
  nav: { services: 'Services', solutions: 'Solutions', industries: 'Industries', resources: 'Ressources', about: 'À propos' },
  allServices: 'Voir tous les services',
  allIndustries: 'Toutes les industries',
  auditCta: 'Demander un audit de visibilité',
  bookCta: 'Parler à un stratège',
  search: 'Rechercher',
  searchHint: 'Rechercher des services, industries, guides…',
  menu: 'Ouvrir le menu complet',
  closeMenu: 'Fermer le menu',
  language: 'Langue',
  clientAccess: 'Accès client',
  frUnavailable: 'French version of this page coming soon',
};
export const ui: Record<Locale, UI> = { en, fr };

