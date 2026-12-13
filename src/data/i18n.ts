import type { Lang, Localized } from './types';

export const isTodo = (v: string): boolean => v.trim().startsWith('TODO:');
export const pick = (l: Localized, lang: Lang): string => l[lang];
export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'vi' : 'en');
export const routeFor = (lang: Lang): string => (lang === 'en' ? '/' : '/vi/');
