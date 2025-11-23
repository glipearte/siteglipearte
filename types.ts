export interface PricingOption {
  name: string;
  price: number;
  description?: string;
  items?: string[];
  note?: string;
}

export interface PricingCategory {
  id: string;
  title: string;
  description?: string;
  options: PricingOption[];
  extras?: PricingOption[];
  disclaimer?: string;
  note?: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface NavItem {
  label: string;
  path: string;
}