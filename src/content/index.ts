import { en } from './en';

export const author = 'Tomáš Veselý';
export const profile = 'https://github.com/bigtcze';
export const linkedin = 'https://www.linkedin.com/in/tomasveselycze';

export const projects = [
  { id: 'autocontroller', name: 'AutoController', url: `${profile}/autocontroller` },
  { id: 'tendo', name: 'Tendo', url: `${profile}/tendo` },
  { id: 'callharbor', name: 'CallHarbor', url: 'https://github.com/CallHarborMCP/callharbor' },
  { id: 'exporter', name: 'Proxmox VE Exporter', url: `${profile}/pve-exporter` },
] as const;

export const defaultLocale = 'en';
export const locales = { en } satisfies Record<string, typeof en>;
export type Locale = keyof typeof locales;
export const languages = Object.keys(locales) as Locale[];
export const home = (lang: Locale) => (lang === defaultLocale ? '/' : `/${lang}/`);
