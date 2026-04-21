import type { LucideIcon } from 'lucide-react';
import { Zap, Shield, Clock, Award, Home, Building2, Lightbulb, BatteryCharging, Wrench, Settings, Users, PhoneCall } from 'lucide-react';

type Job = {
  title: string;
  type: string;
  location: string;
  salary: string;
};

type Service = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
};

type TrustPoint = {
  id: string;
  title: string;
  text: string;
  icon: LucideIcon;
};

export const SERVICES: Service[] = [
  {
    id: 'residential',
    title: 'Home Electrical Repairs',
    description: 'Expert troubleshooting and repairs for all residential electrical issues, from flickering lights to faulty outlets.',
    icon: Home,
    image: 'https://images.unsplash.com/photo-1660330589693-99889d60181e?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    id: 'installations',
    title: 'New Installations',
    description: 'Professional installation of wiring, appliances, and systems for new builds and renovations.',
    icon: Settings,
    image: 'https://plus.unsplash.com/premium_photo-1661342474567-f84bb6959d9f?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    id: 'lighting',
    title: 'Lighting Upgrades',
    description: 'Modern indoor and outdoor lighting solutions to enhance your property\'s beauty and energy efficiency.',
    icon: Lightbulb,
    image: 'https://images.unsplash.com/photo-1772567733035-edbd44fb56b1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    id: 'panels',
    title: 'Panel Upgrades',
    description: 'Safe and efficient fuse box and electrical panel upgrades to meet modern power demands.',
    icon: Zap,
    image: 'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ev-charging',
    title: 'EV Charger Installation',
    description: 'Certified installation of home and commercial electric vehicle charging stations.',
    icon: BatteryCharging,
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'commercial',
    title: 'Commercial Services',
    description: 'Comprehensive electrical solutions for businesses, offices, and retail spaces.',
    icon: Building2,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800'
  }
];

export const TRUST_POINTS: TrustPoint[] = [
  { id: 'licensed', icon: Shield, title: 'Licensed & Insured', text: 'Full peace of mind' },
  { id: 'response', icon: Clock, title: 'Fast Response', text: 'We value your time' },
  { id: 'experts', icon: Award, title: 'Certified Experts', text: 'Highly skilled team' },
  { id: 'support', icon: PhoneCall, title: 'Faster Support', text: 'In Joensuu area' }
];

export const TESTIMONIALS = [
  {
    name: 'Sarah Johnson',
    role: 'Homeowner',
    content: 'The team at VoltSource was incredible. They installed our full smart home system and explained everything perfectly. Very professional!',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200'
  },
  {
    name: 'Michael Chen',
    role: 'Property Manager',
    content: 'We use VoltSource for all our commercial properties. Their response time to emergencies is unmatched. Five stars!',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200'
  }
];

export const TEAM = [
  {
    name: 'David Wilson',
    role: 'Master Electrician',
    image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    name: 'James Miller',
    role: 'Senior Project Lead',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400'
  }
];

export const JOBS: Job[] = [];

export const TRUST_POINT_ICONS = {
  licensed: Shield,
  response: Clock,
  experts: Award,
  support: PhoneCall,
} as const;

export const VALUE_REASON_ICONS = {
  safety: Shield,
  craft: Wrench,
  pricing: Users,
  modern: Zap,
} as const;
