import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon?: LucideIcon;
  image?: string; // For custom image assets
  isAdpPartner?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface NavItem {
  label: string;
  href: string;
  isCta?: boolean;
}