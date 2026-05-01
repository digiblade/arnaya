export type NavItem = {
  label: string;
  href: string;
};

export type Stat = {
  label: string;
  value: number;
  suffix?: string;
};

export type Program = {
  title: string;
  description: string;
  icon: "education" | "health" | "livelihood" | "environment";
  image: string;
};

export type MediaCategory = "photos" | "videos" | "events";

export type MediaItem = {
  id: string;
  title: string;
  type: "image" | "video";
  category: MediaCategory;
  thumbnail: string;
  src: string;
  alt: string;
};

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
};

export type BankDetails = {
  accountName: string;
  accountNumber: string;
  ifscCode: string;
  bankName: string;
};

export type OrgProfile = {
  legalStatus: string;
  registration: string;
  cin: string;
  incorporationDate: string;
  registeredState: string;
  registeredOffice: string;
  primaryFocus: string[];
  beneficiaryGroups: string[];
};
