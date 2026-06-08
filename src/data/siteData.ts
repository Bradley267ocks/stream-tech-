
import { Service, Testimonial, GalleryImage } from '../types';

export const BUSINESS_INFO = {
  name: 'Streamtech Cooling Solutions',
  phone: '084 706 4883',
  whatsapp: '27847064883', // SA format for WhatsApp
  location: 'Home-based business operating throughout the local service area',
  tagline: 'Professional Air Conditioning & Refrigeration Solutions',
  subheadline: 'Expert installation, repairs and maintenance for residential and commercial clients.',
};

export const SERVICES: Service[] = [
  {
    id: 'air-conditioning',
    title: 'Air Conditioning',
    description: 'Expert installation and repairs for residential and commercial spaces.',
    icon: 'Wind',
    image: 'https://i.ibb.co/84t7LXNy/this-ac-system-cools-3-rooms-in6-zoning-guid.png',
    details: ['Installation', 'Repairs', 'Maintenance', 'Fault Finding'],
  },
  {
    id: 'refrigeration',
    title: 'Refrigeration',
    description: 'Commercial refrigeration, cold rooms, and freezer unit solutions.',
    icon: 'Snowflake',
    image: 'https://i.ibb.co/xKKBHm6s/REFRIGARATION.jpg',
    details: ['Commercial Refrigeration', 'Cold Rooms', 'Freezer Units', 'Display Fridges'],
  },
  {
    id: 'ventilation',
    title: 'Ventilation',
    description: 'Advanced extraction and airflow systems for improved air quality.',
    icon: 'Fan',
    image: 'https://i.ibb.co/wGk0tph/residential-ventilation-1.jpg',
    details: ['Ventilation Systems', 'Extraction Systems', 'Airflow Improvements'],
  },
  {
    id: 'hvac-systems',
    title: 'HVAC Systems',
    description: 'Comprehensive heating, cooling, and air management technology.',
    icon: 'Settings',
    image: 'https://i.ibb.co/KpS1g70b/hvac-units-3d-rendered-illustration-VENTALATION.jpg',
    details: ['System Design', 'Equipment Inspections', 'Performance Tuning'],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Johan van der Merwe',
    role: 'Restaurant Owner',
    content: 'Streamtech handled our cold room installation with incredible professionalism. Their attention to detail was top-notch.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Sarah Peterson',
    role: 'Homeowner',
    content: 'Fast response and very affordable pricing for my home AC repair. Highly recommended!',
    rating: 5,
  },
  {
    id: '3',
    name: 'Michael Nkosi',
    role: 'Property Manager',
    content: 'We use Streamtech for all our building ventilation maintenance. Reliable and honest team.',
    rating: 5,
  },
];

export const GALLERY: GalleryImage[] = [
  {
    id: 'g1',
    url: 'https://i.ibb.co/Jwdnr3nF/Sydney-Cool-Room-Installation.webp',
    title: 'Cool Room Installation',
    category: 'Refrigeration',
  },
  {
    id: 'g2',
    url: 'https://i.ibb.co/N2TzLrhQ/polarcool-ROOM-image-4.jpg',
    title: 'Commercial Cold Storage',
    category: 'Refrigeration',
  },
  {
    id: 'g3',
    url: 'https://i.ibb.co/60bzS4LJ/STA-hvac-8-7-23-Maintenance.jpg',
    title: 'System Maintenance',
    category: 'Installations',
  },
  {
    id: 'g4',
    url: 'https://i.ibb.co/84t7LXNy/this-ac-system-cools-3-rooms-in6-zoning-guid.png',
    title: 'Residential Zoning',
    category: 'Air Conditioning',
  },
  {
    id: 'g5',
    url: 'https://i.ibb.co/wGk0tph/residential-ventilation-1.jpg',
    title: 'Residential Ventilation',
    category: 'Ventilation',
  },
  {
    id: 'g6',
    url: 'https://i.ibb.co/xKKBHm6s/REFRIGARATION.jpg',
    title: 'Commercial Refrigeration',
    category: 'Refrigeration',
  },
];

export const WHY_CHOOSE_US = [
  { title: 'Reliable Service', icon: 'Clock' },
  { title: 'Qualified Workmanship', icon: 'Award' },
  { title: 'Affordable Pricing', icon: 'DollarSign' },
  { title: 'Fast Response Times', icon: 'Zap' },
  { title: 'Quality Products', icon: 'CheckCircle' },
  { title: 'Customer Satisfaction', icon: 'Heart' },
];
