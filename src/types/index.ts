export type AppView =
  | "landing"
  | "templates"
  | "consultation"
  | "jurnal"
  | "ai-generator"
  | "pricing"
  | "blog-detail"
  | "about"
  | "contact"
  | "privacy"
  | "terms"
  | "login"
  | "register"
  | "user-dashboard"
  | "admin-dashboard";

export interface NavItem {
  label: string;
  view: AppView;
  icon?: string;
}

export interface Template {
  id: string;
  title: string;
  description: string;
  category: string;
  major: string;
  specialization: string;
  university: string;
  format: string;
  price: number;
  samplePages: number;
  downloads: number;
  rating: number;
  coverImage: string | null;
}

export interface PricingPackage {
  id: string;
  name: string;
  description: string;
  price: number;
  features: string[];
  isPopular: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  university: string;
  major: string;
  avatar: string;
  rating: number;
  comment: string;
}

export interface ConsultationType {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: string;
}

export interface MajorData {
  name: string;
  specializations: string[];
}

export interface UserSession {
  id: string;
  email: string;
  name: string;
  role: "user" | "admin";
  isOnboarded: boolean;
}