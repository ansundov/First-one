import { ServiceProvider } from '../types';

export const sampleProviders: ServiceProvider[] = [
  {
    id: '1',
    name: 'Mike Johnson',
    age: 45,
    profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    serviceType: 'electrician',
    experience: 20,
    rate: 4.8,
    pricePerHour: 85,
    location: 'Downtown',
    description: 'Licensed master electrician with extensive experience in residential and commercial electrical work.',
    phone: '+1 (555) 123-4567',
    email: 'mike.johnson@email.com',
    availability: true,
    specialties: ['Wiring', 'Panel Upgrades', 'Smart Home Installation', 'Emergency Repairs'],
    verificationStatus: 'verified',
    reviews: [
      {
        id: 'r1',
        customerName: 'Sarah Chen',
        rating: 5,
        comment: 'Excellent work! Fixed our electrical issues quickly and professionally.',
        date: '2024-01-15'
      },
      {
        id: 'r2',
        customerName: 'David Wilson',
        rating: 4,
        comment: 'Very knowledgeable and fair pricing.',
        date: '2024-01-10'
      }
    ]
  },
  {
    id: '2',
    name: 'Carlos Rodriguez',
    age: 38,
    profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    serviceType: 'plumber',
    experience: 15,
    rate: 4.6,
    pricePerHour: 75,
    location: 'Midtown',
    description: 'Professional plumber specializing in emergency repairs and bathroom renovations.',
    phone: '+1 (555) 234-5678',
    email: 'carlos.rodriguez@email.com',
    availability: true,
    specialties: ['Emergency Repairs', 'Bathroom Renovation', 'Pipe Installation', 'Leak Detection'],
    verificationStatus: 'verified',
    reviews: [
      {
        id: 'r3',
        customerName: 'Lisa Martinez',
        rating: 5,
        comment: 'Saved the day with a burst pipe emergency. Highly recommend!',
        date: '2024-01-12'
      }
    ]
  },
  {
    id: '3',
    name: 'Jennifer Adams',
    age: 32,
    profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b29c?w=150&h=150&fit=crop&crop=face',
    serviceType: 'hvac',
    experience: 10,
    rate: 4.7,
    pricePerHour: 90,
    location: 'Uptown',
    description: 'HVAC specialist with expertise in installation, maintenance, and energy-efficient solutions.',
    phone: '+1 (555) 345-6789',
    email: 'jennifer.adams@email.com',
    availability: false,
    specialties: ['AC Installation', 'Heating Repair', 'Energy Audits', 'Duct Cleaning'],
    verificationStatus: 'verified',
    reviews: [
      {
        id: 'r4',
        customerName: 'Robert Brown',
        rating: 5,
        comment: 'Professional installation of new AC unit. Great service!',
        date: '2024-01-08'
      }
    ]
  },
  {
    id: '4',
    name: 'Tom Wilson',
    age: 28,
    profileImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    serviceType: 'electrician',
    experience: 6,
    rate: 4.3,
    pricePerHour: 65,
    location: 'Suburbs',
    description: 'Young and enthusiastic electrician with modern approach to electrical solutions.',
    phone: '+1 (555) 456-7890',
    email: 'tom.wilson@email.com',
    availability: true,
    specialties: ['Home Automation', 'LED Installation', 'Outlet Installation', 'Ceiling Fans'],
    verificationStatus: 'verified',
    reviews: [
      {
        id: 'r5',
        customerName: 'Amanda Taylor',
        rating: 4,
        comment: 'Good work installing smart switches throughout the house.',
        date: '2024-01-05'
      }
    ]
  },
  {
    id: '5',
    name: 'Maria Garcia',
    age: 41,
    profileImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    serviceType: 'carpenter',
    experience: 18,
    rate: 4.9,
    pricePerHour: 80,
    location: 'Downtown',
    description: 'Master carpenter specializing in custom furniture and home renovations.',
    phone: '+1 (555) 567-8901',
    email: 'maria.garcia@email.com',
    availability: true,
    specialties: ['Custom Furniture', 'Kitchen Cabinets', 'Trim Work', 'Deck Building'],
    verificationStatus: 'verified',
    reviews: [
      {
        id: 'r6',
        customerName: 'Michael Johnson',
        rating: 5,
        comment: 'Beautiful custom kitchen cabinets. Exceeded expectations!',
        date: '2024-01-03'
      },
      {
        id: 'r7',
        customerName: 'Emily Davis',
        rating: 5,
        comment: 'Amazing craftsmanship on our deck renovation.',
        date: '2023-12-28'
      }
    ]
  },
  {
    id: '6',
    name: 'Steve Anderson',
    age: 52,
    profileImage: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=150&h=150&fit=crop&crop=face',
    serviceType: 'plumber',
    experience: 25,
    rate: 4.5,
    pricePerHour: 95,
    location: 'Eastside',
    description: 'Veteran plumber with decades of experience in all types of plumbing work.',
    phone: '+1 (555) 678-9012',
    email: 'steve.anderson@email.com',
    availability: true,
    specialties: ['Sewer Line Repair', 'Water Heater Installation', 'Repiping', 'Drain Cleaning'],
    verificationStatus: 'verified',
    reviews: [
      {
        id: 'r8',
        customerName: 'Nancy White',
        rating: 4,
        comment: 'Fixed our sewer line issue professionally.',
        date: '2024-01-01'
      }
    ]
  },
  {
    id: '7',
    name: 'Alex Thompson',
    age: 35,
    profileImage: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150&h=150&fit=crop&crop=face',
    serviceType: 'handyman',
    experience: 12,
    rate: 4.4,
    pricePerHour: 55,
    location: 'Westside',
    description: 'Reliable handyman for all your home repair and maintenance needs.',
    phone: '+1 (555) 789-0123',
    email: 'alex.thompson@email.com',
    availability: true,
    specialties: ['General Repairs', 'Painting', 'Drywall', 'Fixture Installation'],
    verificationStatus: 'verified',
    reviews: [
      {
        id: 'r9',
        customerName: 'Chris Lee',
        rating: 4,
        comment: 'Quick and efficient repair work.',
        date: '2023-12-30'
      }
    ]
  },
  {
    id: '8',
    name: 'Rachel Kim',
    age: 29,
    profileImage: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face',
    serviceType: 'painter',
    experience: 8,
    rate: 4.6,
    pricePerHour: 45,
    location: 'Midtown',
    description: 'Professional painter with an eye for detail and color coordination.',
    phone: '+1 (555) 890-1234',
    email: 'rachel.kim@email.com',
    availability: false,
    specialties: ['Interior Painting', 'Exterior Painting', 'Color Consultation', 'Wall Texturing'],
    verificationStatus: 'verified',
    reviews: [
      {
        id: 'r10',
        customerName: 'Mark Rodriguez',
        rating: 5,
        comment: 'Beautiful paint job on our living room. Professional work!',
        date: '2023-12-25'
      }
    ]
  }
];