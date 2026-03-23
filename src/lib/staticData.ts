// Static site data - replace dynamic Payload CMS content
export const siteData = {
  // Hero section
  hero: {
    title: 'Professional Home Care Services',
    subtitle: 'Compassionate care for seniors and elderly loved ones',
    cta: 'Get Started',
  },

  // Services
  services: [
    {
      id: 1,
      title: 'In-Home Assistance',
      description: 'Daily living support including bathing, dressing, and personal care',
      icon: 'Heart',
    },
    {
      id: 2,
      title: 'Medication Management',
      description: 'Professional medication reminders and administration',
      icon: 'Pill',
    },
    {
      id: 3,
      title: 'Mobility Support',
      description: 'Walking assistance and fall prevention for independence',
      icon: 'Users',
    },
    {
      id: 4,
      title: 'Meal Preparation',
      description: 'Nutritious meal planning and preparation services',
      icon: 'UtensilsCrossed',
    },
  ],

  // Care levels
  careLevels: [
    {
      id: 1,
      level: 'Companionship Care',
      description: 'Social engagement and activity support',
      services: ['Conversation and companionship', 'Transportation to appointments', 'Activity planning'],
    },
    {
      id: 2,
      level: 'Personal Care',
      description: 'Assistance with daily living activities',
      services: ['Bathing and grooming', 'Dressing assistance', 'Toileting support', 'Mobility assistance'],
    },
    {
      id: 3,
      level: 'Skilled Nursing Care',
      description: 'Medical and nursing support',
      services: ['Wound care', 'Medication management', 'Health monitoring', 'IV therapy'],
    },
  ],

  // Stats
  stats: [
    { number: '2000+', label: 'Senior Clients Served' },
    { number: '500+', label: 'Professional Caregivers' },
    { number: '15+', label: 'Years of Experience' },
    { number: '98%', label: 'Client Satisfaction' },
  ],

  // Caregivers section
  caregivers: {
    title: 'Our Professional Caregivers',
    description: 'Highly trained, background-checked professionals dedicated to compassionate care',
    highlights: [
      'Certified and licensed caregivers',
      'Rigorous background checks',
      'Ongoing training and development',
      'Available 24/7',
    ],
  },

  // Contact
  contact: {
    phone: '(555) 123-4567',
    email: 'info@ontimecare.com',
    address: '123 Care Street, Wellness City, ST 12345',
  },

  // Footer links
  footerLinks: {
    company: ['About Us', 'Our Services', 'Careers', 'Contact'],
    resources: ['Blog', 'FAQ', 'Privacy Policy', 'Terms of Service'],
    social: ['Facebook', 'Twitter', 'LinkedIn', 'Instagram'],
  },
}

export type SiteData = typeof siteData
