export type Locale = "en" | "ar";

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ProjectItem {
  slug: "project-sarsour" | "gaza-education-hub" | "zaitona-gaza-champions";
  name: LocalizedText;
  shortTag: LocalizedText;
  summary: LocalizedText;
  purpose: LocalizedText;
  details: {
    en: string[];
    ar: string[];
  };
  verifiedHighlights: {
    en: string[];
    ar: string[];
  };
  transparencyNote: LocalizedText;
  image: {
    src: string;
    alt: LocalizedText;
    width: number;
    height: number;
  };
  ctaLabel: LocalizedText;
  donateUrl: string;
  websiteUrl?: string;
}

export interface UpdateItem {
  slug: string;
  category: "event" | "field-update" | "fundraiser";
  categoryLabel: LocalizedText;
  title: LocalizedText;
  dateLabel: LocalizedText;
  isoDate: string;
  summary: LocalizedText;
  body: {
    en: string[];
    ar: string[];
  };
  image: {
    src: string;
    alt: LocalizedText;
    width: number;
    height: number;
  };
  embed?: {
    type: "youtube" | "vimeo";
    url: string;
    title: LocalizedText;
  };
  externalUrl?: {
    label: LocalizedText;
    href: string;
  };
}

export interface GalleryPhoto {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: LocalizedText;
  caption: LocalizedText;
  dateNote?: LocalizedText;
}
