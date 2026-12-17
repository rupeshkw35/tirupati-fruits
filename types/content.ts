export interface ImageAsset {
  src: string;
  alt: string;
  type?: "image" | "video";
}

export interface NavLink {
  label: string;
  href: string;
}

export interface HeaderContent {
  brand: {
    name: string;
    tagline: string;
    href: string;
    logo: ImageAsset;
  };
  navLinks: NavLink[];
  actions: {
    callNow: NavLink;
    getQuote: NavLink;
  };
  mobileMenu: {
    openLabel: string;
    closeLabel: string;
  };
}

export interface HeroContent {
  id: string;
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  titleLocation?: string;
  tagline: string;
  subtitle: string;
  autoSlideMs: number;
  slides: ImageAsset[];
  controls: {
    prevLabel: string;
    nextLabel: string;
  };
  primaryCta: NavLink;
  secondaryCta: NavLink;
}

export interface AboutContent {
  id: string;
  legacyNumber: string;
  legacyLabel: string;
  eyebrow: string;
  title: string;
  quote: string;
  description: string;
  image: ImageAsset;
  highlights: string[];
}

export interface NetworkSectionContent {
  title: string;
  subtitle: string;
  countries: string[];
}

export interface PartnersSectionContent {
  title: string;
  partners: string[];
}

export type StockStatus = "in_stock" | "limited" | "seasonal" | "out_of_stock";

export interface CatalogItem {
  name: string;
  variety: string;
  price: string;
  rateLabel: string;
  statusLabel: string;
  status: StockStatus;
  ctaLabel: string;
  unavailableLabel: string;
  image: ImageAsset;
}

export interface CatalogContent {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  items: CatalogItem[];
}

export interface WhyChooseItem {
  icon: "leaf" | "shield" | "truck" | "headset";
  title: string;
  description: string;
}

export interface WhyChooseContent {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  items: WhyChooseItem[];
}

export interface ServiceItem {
  icon: "store" | "utensils" | "cart" | "sparkles";
  title: string;
  description: string;
  features: string[];
}

export interface ServicesContent {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  items: ServiceItem[];
}

export interface CitiesContent {
  title: string;
  cities: string[];
}

export interface InquiryFormContent {
  nameLabel: string;
  namePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  fruitLabel: string;
  fruitPlaceholder: string;
  quantityLabel: string;
  quantityPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
  sendingLabel: string;
  validationMessage: string;
  errorMessage: string;
  successTitle: string;
  successMessage: string;
  resetLabel: string;
}

export interface InquiryContent {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  form: InquiryFormContent;
}

export interface ContactInfoCard {
  icon: "map" | "phone" | "mail" | "clock";
  label: string;
  value: string;
  href: string;
}

export interface ContactContent {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  cards: ContactInfoCard[];
  banner: {
    title: string;
    subtitle: string;
    ctaLabel: string;
    ctaHref: string;
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqContent {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  items: FaqItem[];
}

export interface RegistrationDetail {
  label: string;
  value: string;
}

export interface FooterContent {
  brandName: string;
  tagline: string;
  description: string;
  logo: ImageAsset;
  quickLinksTitle: string;
  quickLinks: NavLink[];
  servicesTitle: string;
  servicesLinks: NavLink[];
  contactTitle: string;
  phone: string;
  phoneHref: string;
  secondaryPhone?: string;
  secondaryPhoneHref?: string;
  email: string;
  emailHref: string;
  registrations?: RegistrationDetail[];
  copyright: string;
  bottomLeft: string;
  bottomRight: string;
}

export interface GalleryItem {
  type: "image" | "video";
  src: string;
  alt: string;
  title: string;
  category: string;
}

export interface GalleryContent {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  allLabel: string;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
  items: GalleryItem[];
}

export interface FloatingActionsContent {
  quote: NavLink;
  whatsapp: NavLink;
}

export interface FloatingVideoAdContent {
  src: string;
  ariaLabel: string;
  closeLabel: string;
  muteLabel: string;
  unmuteLabel: string;
}

export interface PopupBannerContent {
  src: string;
  alt: string;
  closeLabel: string;
}

export interface SiteContent {
  site: {
    title: string;
    description: string;
  };
  header: HeaderContent;
  floatingActions: FloatingActionsContent;
  floatingVideoAd: FloatingVideoAdContent;
  popupBanner: PopupBannerContent;
  hero: HeroContent;
  about: AboutContent;
  network: NetworkSectionContent;
  partners: PartnersSectionContent;
  catalog: CatalogContent;
  gallery: GalleryContent;
  whyChoose: WhyChooseContent;
  services: ServicesContent;
  cities: CitiesContent;
  inquiry: InquiryContent;
  contact: ContactContent;
  faq: FaqContent;
  footer: FooterContent;
}
