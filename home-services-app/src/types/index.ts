export interface ServiceProvider {
  id: string;
  name: string;
  age: number;
  profileImage: string;
  serviceType: ServiceType;
  experience: number; // years of experience
  rate: number; // rating out of 5
  pricePerHour: number; // in USD
  location: string;
  description: string;
  phone: string;
  email: string;
  availability: boolean;
  specialties: string[];
  reviews: Review[];
  verificationStatus: 'verified' | 'pending' | 'unverified';
}

export interface Review {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
}

export type ServiceType = 
  | 'electrician'
  | 'plumber'
  | 'hvac'
  | 'carpenter'
  | 'painter'
  | 'handyman'
  | 'roofer'
  | 'locksmith'
  | 'appliance-repair'
  | 'cleaning';

export interface FilterOptions {
  serviceType: ServiceType | 'all';
  location: string;
  minRate: number;
  maxPrice: number;
  availableOnly: boolean;
}