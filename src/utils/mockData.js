/**
 * Mock Data for WorkHive Application
 * This file contains all the mock data for workers, equipment, and bookings
 */

// Service categories with main categories and subcategories
export const serviceCategories = [
  {
    id: 1,
    name: 'Construction & Civil Works',
    icon: '🏗️',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    description: 'Building infrastructure and structural services',
    subcategories: [
      'Structural Workers', 'Mason / Cement Workers', 'Concrete Workers', 
      'Steel Fixers / Bar Benders', 'Carpenters (Construction)', 
      'Electricians (Site)', 'Plumbers', 'Welders', 'Painters (Construction)',
      'Tile & Flooring Workers', 'Scaffolding Workers', 'Heavy Equipment Operators',
      'Site Helpers / Laborers', 'Site Supervisors', 'Civil Engineers', 'Quantity Surveyors'
    ]
  },
  {
    id: 2,
    name: 'Interior Design & Architecture',
    icon: '🏠',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
    description: 'Design and architectural services for interiors',
    subcategories: [
      'Interior Designers', 'Modular Kitchen Specialists', 'Wardrobe Designers',
      'Furniture Designers', '3D Visualizers', 'CAD Draftsmen', 'Architects',
      'Landscape Designers', 'Lighting Designers', 'False Ceiling Experts'
    ]
  },
  {
    id: 3,
    name: 'Retail & Store Operations',
    icon: '🏬',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
    description: 'Retail management and store operations staff',
    subcategories: [
      'Store Managers', 'Assistant Store Managers', 'Sales Executives', 'Cashiers',
      'Visual Merchandisers', 'Inventory Managers', 'Warehouse Staff',
      'Delivery Executives', 'Customer Support Staff', 'Marketing Executives', 'Retail Supervisors'
    ]
  },
  {
    id: 4,
    name: 'IT & Digital Services',
    icon: '💻',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80',
    description: 'Technology and digital development professionals',
    subcategories: [
      'Web Developers', 'Frontend Developers', 'Backend Developers', 'Full Stack Developers',
      'Mobile App Developers', 'UI/UX Designers', 'Graphic Designers', 'DevOps Engineers',
      'Cloud Engineers', 'Data Analysts', 'AI/ML Engineers', 'Cybersecurity Specialists'
    ]
  },
  {
    id: 5,
    name: 'Marketing & Sales',
    icon: '📊',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    description: 'Marketing professionals and sales experts',
    subcategories: [
      'Digital Marketing Specialists', 'SEO Experts', 'Social Media Managers',
      'Content Writers', 'Copywriters', 'Email Marketing Specialists', 'PPC/Ads Experts',
      'Brand Managers', 'Business Development Executives', 'Sales Managers'
    ]
  },
  {
    id: 6,
    name: 'Logistics & Transportation',
    icon: '🚛',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
    description: 'Transportation and supply chain management',
    subcategories: [
      'Delivery Drivers', 'Truck Drivers', 'Warehouse Managers', 'Logistics Coordinators',
      'Packing Staff', 'Fleet Managers', 'Supply Chain Analysts'
    ]
  },
  {
    id: 7,
    name: 'Healthcare & Medical',
    icon: '🏥',
    image: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80',
    description: 'Medical and healthcare professionals',
    subcategories: [
      'Nurses', 'Pharmacists', 'Lab Technicians', 'Caregivers / Home Nurses',
      'Physiotherapists', 'Medical Representatives'
    ]
  },
  {
    id: 8,
    name: 'Education & Training',
    icon: '📚',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80',
    description: 'Teaching and training professionals',
    subcategories: [
      'School Teachers', 'Tutors (Online/Offline)', 'Trainers (Skill-based)',
      'Corporate Trainers', 'Coaching Center Faculty', 'Language Trainers'
    ]
  },
  {
    id: 9,
    name: 'Hospitality & Food Services',
    icon: '🍽️',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    description: 'Restaurant and hotel service staff',
    subcategories: [
      'Chefs', 'Cooks', 'Bakers', 'Restaurant Managers', 'Waiters / Stewards',
      'Bartenders', 'Hotel Receptionists', 'Housekeeping Staff'
    ]
  },
  {
    id: 10,
    name: 'Admin & Office Support',
    icon: '📁',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    description: 'Administrative and office management staff',
    subcategories: [
      'Office Assistants', 'Receptionists', 'HR Executives', 'Accountants',
      'Data Entry Operators', 'Operations Managers', 'Personal Assistants'
    ]
  },
  {
    id: 11,
    name: 'Domestic & Personal Services',
    icon: '🏡',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80',
    description: 'Home and personal care services',
    subcategories: [
      'Housemaids', 'Cleaners', 'Drivers (Personal)', 'Babysitters', 'Elder Care Assistants', 'Security Guards'
    ]
  },
  {
    id: 12,
    name: 'Creative & Media',
    icon: '🎬',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80',
    description: 'Creative professionals and media experts',
    subcategories: [
      'Photographers', 'Videographers', 'Video Editors', 'Animators',
      'Content Creators', 'Influencers'
    ]
  }
];

// Legacy categories (kept for backward compatibility)
export const categories = [
  { id: 1, name: 'Plumber', icon: '🔧', description: 'Expert plumbing services' },
  { id: 2, name: 'Electrician', icon: '⚡', description: 'Professional electrical work' },
  { id: 3, name: 'Carpenter', icon: '🪚', description: 'Quality carpentry services' },
  { id: 4, name: 'Painter', icon: '🎨', description: 'Interior and exterior painting' },
  { id: 5, name: 'Cleaner', icon: '🧹', description: 'Deep cleaning services' },
  { id: 6, name: 'HVAC', icon: '❄️', description: 'Heating and cooling services' },
];

// Mock workers data
export const workers = [
  {
    id: 1,
    name: 'John Smith',
    category: 'Plumber',
    categoryId: 1,
    rating: 4.8,
    reviews: 124,
    price: 400,
    image: '👨‍🔧',
    skills: ['Pipe Repair', 'Leak Fixing', 'Installation', 'Drain Cleaning'],
    bio: 'Experienced plumber with 10+ years of service. Specialized in residential and commercial plumbing.',
    location: 'Downtown',
    available: true,
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    category: 'Electrician',
    categoryId: 2,
    rating: 4.9,
    reviews: 89,
    price: 520,
    image: '👩‍🔧',
    skills: ['Wiring', 'Panel Installation', 'Troubleshooting', 'Safety Inspections'],
    bio: 'Licensed electrician with expertise in modern electrical systems and smart home installations.',
    location: 'Midtown',
    available: true,
  },
  {
    id: 3,
    name: 'Mike Wilson',
    category: 'Carpenter',
    categoryId: 3,
    rating: 4.7,
    reviews: 156,
    price: 440,
    image: '👨‍🔨',
    skills: ['Custom Furniture', 'Cabinet Making', 'Framing', 'Trim Work'],
    bio: 'Master carpenter specializing in custom woodwork and home renovations.',
    location: 'Uptown',
    available: true,
  },
  {
    id: 4,
    name: 'Emily Davis',
    category: 'Painter',
    categoryId: 4,
    rating: 4.6,
    reviews: 98,
    price: 360,
    image: '👩‍🎨',
    skills: ['Interior Painting', 'Exterior Painting', 'Wallpaper', 'Texture Work'],
    bio: 'Professional painter with an eye for detail and color matching expertise.',
    location: 'Downtown',
    available: true,
  },
  {
    id: 5,
    name: 'David Brown',
    category: 'Plumber',
    categoryId: 1,
    rating: 4.5,
    reviews: 67,
    price: 380,
    image: '👨‍🔧',
    skills: ['Emergency Repairs', 'Water Heater', 'Fixture Installation'],
    bio: '24/7 emergency plumbing services available. Fast response time guaranteed.',
    location: 'Suburbs',
    available: true,
  },
  {
    id: 6,
    name: 'Lisa Anderson',
    category: 'Cleaner',
    categoryId: 5,
    rating: 4.9,
    reviews: 203,
    price: 280,
    image: '👩‍💼',
    skills: ['Deep Cleaning', 'Move-in/out', 'Office Cleaning', 'Carpet Cleaning'],
    bio: 'Professional cleaning services with eco-friendly products. Satisfaction guaranteed.',
    location: 'Citywide',
    available: true,
  },
  {
    id: 7,
    name: 'Robert Taylor',
    category: 'Electrician',
    categoryId: 2,
    rating: 4.7,
    reviews: 112,
    price: 480,
    image: '👨‍🔧',
    skills: ['Commercial Wiring', 'LED Installation', 'Generator Setup'],
    bio: 'Commercial and residential electrician with 15 years of experience.',
    location: 'Business District',
    available: true,
  },
  {
    id: 8,
    name: 'Jennifer Lee',
    category: 'HVAC',
    categoryId: 6,
    rating: 4.8,
    reviews: 145,
    price: 560,
    image: '👩‍🔧',
    skills: ['AC Repair', 'Heating Systems', 'Duct Cleaning', 'Installation'],
    bio: 'HVAC specialist providing year-round comfort solutions for your home or office.',
    location: 'Metro Area',
    available: true,
  },
];

// Mock equipment data
export const equipment = [
  {
    id: 1,
    name: 'Power Drill Set',
    category: 'Construction',
    price: 2000,
    image: '🔩',
    description: 'Professional power drill with multiple bits and accessories',
    available: 5,
    dailyRate: true,
  },
  {
    id: 2,
    name: 'Pressure Washer',
    category: 'Cleaning',
    price: 3200,
    image: '💧',
    description: 'High-pressure washer for deep cleaning exteriors',
    available: 3,
    dailyRate: true,
  },
  {
    id: 3,
    name: 'Ladder (12ft)',
    category: 'Maintenance',
    price: 1200,
    image: '🪜',
    description: 'Sturdy extension ladder for high-reach tasks',
    available: 8,
    dailyRate: true,
  },
  {
    id: 4,
    name: 'Tile Cutter',
    category: 'Construction',
    price: 2400,
    image: '🔨',
    description: 'Professional tile cutting tool for precise cuts',
    available: 4,
    dailyRate: true,
  },
  {
    id: 5,
    name: 'Vacuum Cleaner (Industrial)',
    category: 'Cleaning',
    price: 2800,
    image: '🧹',
    description: 'Heavy-duty vacuum for large area cleaning',
    available: 6,
    dailyRate: true,
  },
  {
    id: 6,
    name: 'Paint Sprayer',
    category: 'Maintenance',
    price: 3600,
    image: '🎨',
    description: 'Professional paint sprayer for efficient painting',
    available: 2,
    dailyRate: true,
  },
  {
    id: 7,
    name: 'Generator (5000W)',
    category: 'Construction',
    price: 4800,
    image: '⚡',
    description: 'Portable generator for power backup and job sites',
    available: 3,
    dailyRate: true,
  },
  {
    id: 8,
    name: 'Scaffolding Set',
    category: 'Construction',
    price: 6400,
    image: '🏗️',
    description: 'Professional scaffolding for safe high-level work',
    available: 2,
    dailyRate: true,
  },
];

// Mock reviews data
export const reviews = {
  1: [
    { id: 1, user: 'Alice M.', rating: 5, comment: 'Excellent service! Fixed my leak quickly.', date: '2024-01-15' },
    { id: 2, user: 'Bob K.', rating: 4, comment: 'Professional and on time. Would recommend.', date: '2024-01-10' },
  ],
  2: [
    { id: 3, user: 'Carol P.', rating: 5, comment: 'Great work on my electrical panel upgrade!', date: '2024-01-18' },
    { id: 4, user: 'David R.', rating: 5, comment: 'Very knowledgeable and professional.', date: '2024-01-12' },
  ],
};

// Generate available time slots for a worker
export const generateTimeSlots = (date, workerId) => {
  const slots = [];
  const hours = [9, 10, 11, 12, 13, 14, 15, 16, 17]; // 9 AM to 5 PM
  
  // Simulate some slots being booked
  const bookedSlots = workerId % 3 === 0 ? [11, 14] : workerId % 2 === 0 ? [10] : [];
  
  hours.forEach(hour => {
    if (!bookedSlots.includes(hour)) {
      slots.push({
        time: `${hour.toString().padStart(2, '0')}:00`,
        available: true,
      });
    } else {
      slots.push({
        time: `${hour.toString().padStart(2, '0')}:00`,
        available: false,
      });
    }
  });
  
  return slots;
};

// Mock API functions
export const mockAPI = {
  // Get all workers
  getWorkers: () => Promise.resolve(workers),
  
  // Get workers by category
  getWorkersByCategory: (categoryId) => 
    Promise.resolve(workers.filter(w => w.categoryId === categoryId)),
  
  // Get worker by ID
  getWorkerById: (id) => 
    Promise.resolve(workers.find(w => w.id === parseInt(id))),
  
  // Get all equipment
  getEquipment: () => Promise.resolve(equipment),
  
  // Get equipment by ID
  getEquipmentById: (id) => 
    Promise.resolve(equipment.find(e => e.id === parseInt(id))),
  
  // Get time slots for a worker on a specific date
  getTimeSlots: (workerId, date) => 
    Promise.resolve(generateTimeSlots(date, workerId)),
  
  // Submit booking
  submitBooking: (bookingData) => {
    console.log('Booking submitted:', bookingData);
    return Promise.resolve({
      success: true,
      bookingId: `BK-${Date.now()}`,
      ...bookingData,
    });
  },
  
  // Process payment (mock)
  processPayment: (paymentData) => {
    console.log('Payment processed:', paymentData);
    return Promise.resolve({
      success: true,
      transactionId: `TXN-${Date.now()}`,
      ...paymentData,
    });
  },
};
