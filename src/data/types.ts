export type Lang = 'en' | 'vi';
export type Localized = { en: string; vi: string };

export type UiKey =
  | 'about' | 'skills' | 'experience' | 'projects' | 'contact' | 'education'
  | 'downloadCv' | 'github' | 'emailMe' | 'linkedin' | 'source' | 'live'
  | 'switchLang' | 'toggleTheme' | 'skipToContent' | 'nav' | 'contactTitle';

export type Profile = {
  site: {
    name: string;
    title: Localized;
    description: Localized;
    ogImage: string;
  };
  person: {
    name: string;
    handle: string;
    headline: Localized;
    pitch: Localized;
    location: Localized;
    email: string;
    github: string;
    linkedin: string;
    phone: string;
    showPhone: boolean;
    cv: Localized;
  };
  stats: { value: string; label: Localized }[];
  about: Localized;
  skills: { group: Localized; items: string[] }[];
  experience: {
    company: string;
    companyNote: string;
    period: Localized;
    roles: { title: Localized; period: Localized; bullets: Localized[] }[];
  }[];
  projects: {
    name: string;
    description: Localized;
    tech: string[];
    repo: string;
    demo: string;
    image: string;
  }[];
  education: { degree: Localized; school: Localized; period: string; award: Localized; cert: Localized };
  ui: Record<UiKey, Localized>;
};
