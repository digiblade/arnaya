import type {
  BankDetails,
  MediaItem,
  NavItem,
  OrgProfile,
  Program,
  Stat,
  Testimonial,
} from "@/types/content";

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Impact", href: "#impact" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Donate", href: "#donate" },
  { label: "Contact", href: "#contact" },
];

export const heroContent = {
  title: "Aranya Gurukulam Foundation",
  tagline:
    "A Gurukulam-inspired NGO nurturing rural and tribal communities through education, skills, health, and sustainable living.",
};

export const orgProfile: OrgProfile = {
  legalStatus: "Non-government organization",
  registration: "Registered under the Companies Act",
  cin: "U88900CT2024NPL016862",
  incorporationDate: "18 September 2024",
  registeredState: "Chhattisgarh",
  registeredOffice: "Bilaspur, Chhattisgarh",
  primaryFocus: ["Education", "Rural & tribal development", "Skill development", "Environmental awareness", "Health and social upliftment"],
  beneficiaryGroups: ["Rural students", "Tribal communities", "Economically weaker sections", "Youth seeking guidance and opportunity"],
};

export const aboutContent = {
  intro:
    "Aranya Gurukulam Foundation is an India-based non-profit working with rural and underprivileged communities through education, holistic development, and value-based social impact. Its model combines traditional Gurukulam wisdom with modern knowledge to create long-term, measurable change.",
  vision:
    "To create a harmonious society rooted in traditional wisdom and modern knowledge, where individuals, especially from rural, tribal, and underprivileged communities, are empowered through holistic education, sustainable living, and value-based development.",
  mission:
    "To provide accessible and quality education to children and youth in rural and tribal areas. To revive and promote the Gurukulam system of learning, integrating Indian culture, ethics, and life skills with contemporary education. To work towards skill development and livelihood generation, enabling self-reliance and dignity. To promote environmental awareness and sustainable practices, fostering a deep connection with nature. To organize health, awareness, and social upliftment programs for marginalized communities. To nurture character-building, leadership, and social responsibility among individuals.",
};

export const programs: Program[] = [
  {
    title: "Gurukulam Learning Centers",
    description:
      "Free and accessible learning support for rural and tribal children, blending foundational education with values, mentorship, and life skills.",
    icon: "education",
    image: "/images/gallery/learning.jpeg",
  },
  {
    title: "Health & Awareness Camps",
    description:
      "Community health initiatives, awareness drives, and preventive support programs for marginalized families.",
    icon: "health",
    image: "/images/gallery/health.jpeg",
  },
  {
    title: "Skill & Livelihood Support",
    description:
      "Career guidance, skill-building, and livelihood pathways that help youth and families move toward self-reliance.",
    icon: "livelihood",
    image: "/images/gallery/skill.jpeg",
  },
  {
    title: "Nature & Sustainability",
    description:
      "Environmental awareness, sustainable practices, and nature-connected learning that reinforce responsible citizenship.",
    icon: "environment",
    image: "/images/gallery/nature.jpeg",
  },
];

export const impactStats: Stat[] = [
  { label: "Children Supported", value: 4800, suffix: "+" },
  { label: "Villages Reached", value: 72, suffix: "+" },
  { label: "Women Trained", value: 1600, suffix: "+" },
  { label: "Volunteer Hours", value: 24000, suffix: "+" },
];

export const galleryItems: MediaItem[] = [
  {
    id: "photo-1",
    title: "Community Moments 1",
    type: "image",
    category: "photos",
    thumbnail: "/images/gallery/1.jpeg",
    src: "/images/gallery/1.jpeg",
    alt: "Gallery photo 1 from community activities",
  },
  {
    id: "photo-2",
    title: "Community Moments 2",
    type: "image",
    category: "events",
    thumbnail: "/images/gallery/2.jpeg",
    src: "/images/gallery/2.jpeg",
    alt: "Gallery photo 2 from community events",
  },
  {
    id: "photo-3",
    title: "Community Moments 3",
    type: "image",
    category: "photos",
    thumbnail: "/images/gallery/3.jpeg",
    src: "/images/gallery/3.jpeg",
    alt: "Gallery photo 3 from field activities",
  },
  {
    id: "photo-4",
    title: "Community Moments 4",
    type: "image",
    category: "events",
    thumbnail: "/images/gallery/4.jpeg",
    src: "/images/gallery/4.jpeg",
    alt: "Gallery photo 4 from outreach programs",
  },
  {
    id: "photo-5",
    title: "Community Moments 5",
    type: "image",
    category: "photos",
    thumbnail: "/images/gallery/5.jpeg",
    src: "/images/gallery/5.jpeg",
    alt: "Gallery photo 5 from village initiative",
  },
  {
    id: "photo-6",
    title: "Community Moments 6",
    type: "image",
    category: "events",
    thumbnail: "/images/gallery/6.jpeg",
    src: "/images/gallery/6.jpeg",
    alt: "Gallery photo 6 from community support programs",
  },
  {
    id: "photo-7",
    title: "Community Moments 7",
    type: "image",
    category: "photos",
    thumbnail: "/images/gallery/7.jpeg",
    src: "/images/gallery/7.jpeg",
    alt: "Gallery photo 7 from learning and development activities",
  },
  {
    id: "photo-8",
    title: "Community Moments 8",
    type: "image",
    category: "events",
    thumbnail: "/images/gallery/8.jpeg",
    src: "/images/gallery/8.jpeg",
    alt: "Gallery photo 8 from grassroots interventions",
  },
  {
    id: "photo-9",
    title: "Community Moments 9",
    type: "image",
    category: "photos",
    thumbnail: "/images/gallery/9.jpeg",
    src: "/images/gallery/9.jpeg",
    alt: "Gallery photo 9 from rural engagement",
  },
  {
    id: "photo-10",
    title: "Community Moments 10",
    type: "image",
    category: "events",
    thumbnail: "/images/gallery/10.jpeg",
    src: "/images/gallery/10.jpeg",
    alt: "Gallery photo 10 from community event highlights",
  },
  {
    id: "photo-11",
    title: "Community Moments 11",
    type: "image",
    category: "photos",
    thumbnail: "/images/gallery/11.jpeg",
    src: "/images/gallery/11.jpeg",
    alt: "Gallery photo 11 from community activities",
  },
  {
    id: "photo-12",
    title: "Community Moments 12",
    type: "image",
    category: "events",
    thumbnail: "/images/gallery/12.jpeg",
    src: "/images/gallery/12.jpeg",
    alt: "Gallery photo 12 from community events",
  },
  {
    id: "photo-13",
    title: "Community Moments 13",
    type: "image",
    category: "photos",
    thumbnail: "/images/gallery/13.jpeg",
    src: "/images/gallery/13.jpeg",
    alt: "Gallery photo 13 from field activities",
  },
  {
    id: "photo-14",
    title: "Community Moments 14",
    type: "image",
    category: "events",
    thumbnail: "/images/gallery/14.jpeg",
    src: "/images/gallery/14.jpeg",
    alt: "Gallery photo 14 from outreach programs",
  },
  {
    id: "photo-15",
    title: "Community Moments 15",
    type: "image",
    category: "photos",
    thumbnail: "/images/gallery/15.jpeg",
    src: "/images/gallery/15.jpeg",
    alt: "Gallery photo 15 from village initiative",
  },
  {
    id: "photo-16",
    title: "Community Moments 16",
    type: "image",
    category: "events",
    thumbnail: "/images/gallery/16.jpeg",
    src: "/images/gallery/16.jpeg",
    alt: "Gallery photo 16 from community support programs",
  },
  {
    id: "photo-17",
    title: "Community Moments 17",
    type: "image",
    category: "photos",
    thumbnail: "/images/gallery/17.jpeg",
    src: "/images/gallery/17.jpeg",
    alt: "Gallery photo 17 from learning and development activities",
  },
  {
    id: "photo-18",
    title: "Community Moments 18",
    type: "image",
    category: "events",
    thumbnail: "/images/gallery/18.jpeg",
    src: "/images/gallery/18.jpeg",
    alt: "Gallery photo 18 from grassroots interventions",
  },
  {
    id: "photo-19",
    title: "Community Moments 19",
    type: "image",
    category: "photos",
    thumbnail: "/images/gallery/19.jpeg",
    src: "/images/gallery/19.jpeg",
    alt: "Gallery photo 19 from rural engagement",
  },
  {
    id: "photo-logo-1",
    title: "Foundation Logo 1",
    type: "image",
    category: "photos",
    thumbnail: "/images/gallery/logo1.jpeg",
    src: "/images/gallery/logo1.jpeg",
    alt: "Aranya Gurukulam logo version 1",
  },
  {
    id: "photo-logo-2",
    title: "Foundation Logo 2",
    type: "image",
    category: "events",
    thumbnail: "/images/gallery/logo2.jpeg",
    src: "/images/gallery/logo2.jpeg",
    alt: "Aranya Gurukulam logo version 2",
  },
  {
    id: "video-1",
    title: "Field Story Video",
    type: "video",
    category: "videos",
    thumbnail: "/images/gallery/1.jpeg",
    src: "/images/gallery/1.mp4",
    alt: "Video story from field activities",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "My daughter was the first in our family to complete primary school. The learning center gave her confidence and a real future.",
    author: "Savitri Devi",
    role: "Parent, Kolar District",
  },
  {
    quote:
      "The health camp identified my condition early. Timely support from the foundation changed my life.",
    author: "Ramesh M.",
    role: "Farmer, Chitradurga",
  },
  {
    quote:
      "Our self-help group now runs two small businesses. We can support our families with dignity.",
    author: "Fathima Banu",
    role: "SHG Member",
  },
];

export const bankDetails: BankDetails = {
  accountName: "Aranya Gurukulam Foundation",
  accountNumber: "12345678901234",
  ifscCode: "SBIN0001234",
  bankName: "State Bank of India",
};

export const contactDetails = {
  address:
    "Behind Geeta hotel, Telephone Exchange Road, Nirala Nagar, Bilaspur, Chhattisgarh 495001",
  email: "aranya.gurukulam@gmail.com",
  phones: ["+91 7587453975", "+91 7000378773"],
};

export const socialLinks = [
  { label: "Facebook", href: "https://facebook.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "YouTube", href: "https://youtube.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
];
