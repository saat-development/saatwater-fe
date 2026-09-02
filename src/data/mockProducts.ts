import waterVendingOne from '../assets/images/products/water-vending-1.webp';
import waterVendingTwo from '../assets/images/products/water-vending-2.webp';
import waterVendingThree from '../assets/images/products/water-vending-3.webp';
import waterVendingFour from '../assets/images/products/water-vending-4.webp';

import waterVending1Back from '../assets/images/product-details/water-vending-1.1.webp';
import waterVending1People from '../assets/images/product-details/water-vending-1.2.webp';
import waterVending2Back from '../assets/images/product-details/water-vending-2.1.webp';
import waterVending2People from '../assets/images/product-details/water-vending-2.2.webp';
import waterVending3People from '../assets/images/product-details/water-vending-3.2.webp';
import waterVending4Back from '../assets/images/product-details/water-vending-4.1.webp';
import waterVending4People from '../assets/images/product-details/water-vending-4.2.webp';

import householdMachine from '../assets/images/products/household-machine.webp';
import householdFilter from '../assets/images/products/household-filter.png';
import waterDispenser from '../assets/images/products/water-dispenser.png';
import householdFilterMachine from '../assets/images/products/household-filter2.webp';

import householdMachine1Water from '../assets/images/product-details/household-filter-1.1.webp';
import householdMachine1Part from '../assets/images/product-details/household-filter-1.2.webp';
import householdMachine2Part from '../assets/images/product-details/household-filter-2.2.webp';
import householdMachine3Water from '../assets/images/product-details/household-filter-3.1.webp';
import householdMachine3Part from '../assets/images/product-details/household-filter-3.2.webp';
import householdMachine4Water from '../assets/images/product-details/household-filter-4.1.webp';
import householdMachine4Part from '../assets/images/product-details/household-filter-4.2.webp';

import filterSamsung from '../assets/images/products/filter-samsung.png';
import filterLG from '../assets/images/products/filter-lg.webp';
import filterPure from '../assets/images/products/filter-pure.webp';
import filterMist from '../assets/images/products/filter-mist.webp';

import filterSamsungBox from '../assets/images/product-details/filter-samsung-1.1.webp';
import filterSamsungBox1 from '../assets/images/product-details/filter-samsung-1.2.webp';
import filterSamsungBox2 from '../assets/images/product-details/filter-samsung-1.3.webp';

import filterLGBox from '../assets/images/product-details/filter-lg-2.1.webp';
import filterLGBox1 from '../assets/images/product-details/filter-lg-2.2.webp';
import filterLGBox2 from '../assets/images/product-details/filter-lg-2.3.webp';

import filterPureBox from '../assets/images/product-details/filter-pure-3.1.webp';
import filterPureBox1 from '../assets/images/product-details/filter-pure-3.2.webp';
import filterPureBox2 from '../assets/images/product-details/filter-pure-3.3.webp';

import filterMistBox from '../assets/images/product-details/filter-mist-4.1.webp';
import filterMistBox1 from '../assets/images/product-details/filter-mist-4.2.webp';
import filterMistBox2 from '../assets/images/product-details/filter-mist-4.3.webp';

import productImage from '../assets/images/product-details/water-vending-custom.webp';
import product1Image from '../assets/images/product-details/household-filter-custom-1.webp';
import product2Image from '../assets/images/product-details/household-filter-custom-2.webp';
import product3Image from '../assets/images/product-details/household-filter-custom-3.webp';
import product4Image from '../assets/images/product-details/household-filter-custom-4.webp';
import productFilter from '../assets/images/product-details/filter-custom.webp';

import filterImage from '../assets/images/product-details/water-vending-filter.webp';
import filter1Image from '../assets/images/product-details/household-filter-1.webp';
import filter2Image from '../assets/images/product-details/household-filter-2.webp';
import filter3Image from '../assets/images/product-details/household-filter-3.webp';
import filter4Image from '../assets/images/product-details/household-filter-4.webp';
import filter from '../assets/images/product-details/filter.webp';

export type ProductCategory =
  'water-vending' | 'home-filter' | 'replacement-filter';

export interface ProductFilter {
  name: string;
  type: string;
  purpose: string;
  stage?: string;
  image?: string;
}

export interface ProductSpecification {
  label: string;
  value: string;
  image?: string;
}

export interface ProductBenefit {
  title: string;
  description: string;
}

export interface ProductProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  image: string;
  images: string[];
  price: string;
  originalPrice?: string;
  isNew?: boolean;
  features: string[];
  benefits: ProductBenefit[];
  technology: string;
  processSteps: ProductProcessStep[];
  filters: ProductFilter[];
  specifications: ProductSpecification[];
  specificationImage?: string;
  filterImage?: string;
  shopUrl?: string;
}

const waterVendingFeatures: string[] = [
  '7-stage RO water filtration system',
  'Production capacity of up to 1,600 liters per day',
  '24-hour automatic self-service operation',
  'KHQR and Cambodian cash payment',
  'Suitable for rental homes, schools, and communities',
  'Helps reduce single-use plastic bottle consumption',
];

const waterVendingBenefits: ProductBenefit[] = [
  {
    title: 'Automated Income Opportunity',
    description:
      'The self-service system is designed to support automated water sales with minimal daily supervision.',
  },
  {
    title: 'High Market Demand',
    description:
      'A production capacity of up to 1,600 liters per day makes the machine suitable for locations with regular demand for purified water.',
  },
  {
    title: 'Convenient Payment',
    description:
      'Customers can pay using KHQR or Cambodian cash for a simple and convenient purchasing experience.',
  },
  {
    title: 'More Sustainable Water Access',
    description:
      'The refillable water model can help reduce reliance on single-use plastic water bottles.',
  },
];

const waterVendingProcessSteps: ProductProcessStep[] = [
  {
    number: '01',
    title: 'Pre-Filtration',
    description:
      'Water passes through the initial filtration stages to reduce larger suspended particles, dirt, and sediment.',
  },
  {
    number: '02',
    title: 'Carbon Filtration',
    description:
      'Activated carbon filtration helps reduce chlorine, odors, and unwanted taste from the incoming water.',
  },
  {
    number: '03',
    title: 'Reverse Osmosis',
    description:
      'The RO membrane provides a key purification stage that helps reduce dissolved impurities from the water.',
  },
  {
    number: '04',
    title: 'Final Treatment',
    description:
      'Additional post-filtration and final treatment stages prepare the purified water for safe and convenient dispensing.',
  },
];

const waterVendingFilters: ProductFilter[] = [
  {
    name: 'Stage 1',
    type: 'Sediment Filtration',
    stage: 'Pre-Filtration',
    purpose:
      'Helps reduce dirt, sand, rust, and larger suspended particles from incoming water.',
  },
  {
    name: 'Stage 2',
    type: 'Pre-Filtration',
    stage: 'Pre-Filtration',
    purpose:
      'Provides additional mechanical filtration before the water reaches the carbon treatment stage.',
  },
  {
    name: 'Stage 3',
    type: 'Carbon Filtration',
    stage: 'Carbon Filtration',
    purpose: 'Helps reduce chlorine, odors, and unwanted taste from the water.',
  },
  {
    name: 'Stage 4',
    type: 'Reverse Osmosis',
    stage: 'Reverse Osmosis',
    purpose:
      'The RO membrane helps reduce dissolved impurities and provides the main purification stage.',
  },
  {
    name: 'Stage 5',
    type: 'Fine Filtration',
    stage: 'Fine Filtration',
    purpose: 'Provides additional filtration after the RO purification stage.',
  },
  {
    name: 'Stage 6',
    type: 'Post-Filtration',
    stage: 'Post-Filtration',
    purpose:
      'Provides additional treatment before the purified water reaches the dispensing system.',
  },
  {
    name: 'Stage 7',
    type: 'Final Treatment',
    stage: 'Final Treatment',
    purpose:
      'Final treatment stage before purified water is made available for customers.',
  },
];

const homeFilterFeatures: string[] = [
  'Multi-stage filtration',
  'Designed for everyday household use',
  'Easy operation',
  'Convenient drinking water access',
  'Suitable for household environments',
];

const homeFilterBenefits: ProductBenefit[] = [
  {
    title: 'Designed for Home Use',
    description:
      'Provides a convenient water purification solution for everyday household use.',
  },
  {
    title: 'Compact Design',
    description: 'Designed to fit conveniently within household environments.',
  },
  {
    title: 'Easy Operation',
    description:
      'Simple operation makes it suitable for everyday drinking water needs.',
  },
];

const homeFilterProcessSteps: ProductProcessStep[] = [
  {
    number: '01',
    title: 'Sediment Filtration',
    description:
      'The first stage helps reduce dirt, sand, rust, and suspended particles from incoming water.',
  },
  {
    number: '02',
    title: 'Carbon Filtration',
    description:
      'Activated carbon helps reduce chlorine, odors, and unwanted taste.',
  },
  {
    number: '03',
    title: 'Fine Filtration',
    description:
      'A fine filtration stage provides additional treatment before the water is used.',
  },
  {
    number: '04',
    title: 'Final Treatment',
    description:
      'The treated water passes through the final stage before being delivered for household use.',
  },
];

const homeFilterFilters: ProductFilter[] = [
  {
    name: 'Sediment Filter',
    type: 'Pre-Filtration',
    stage: 'Pre-Filtration',
    purpose:
      'Helps reduce dirt, sand, rust, and suspended particles from the water.',
    image: filterSamsung,
  },
  {
    name: 'Carbon Filter',
    type: 'Carbon Filtration',
    stage: 'Carbon Filtration',
    purpose: 'Helps reduce chlorine, odors, and unwanted taste.',
    image: filterLG,
  },
  {
    name: 'Fine Filter',
    type: 'Fine Filtration',
    stage: 'Fine Filtration',
    purpose: 'Provides additional filtration before the water is used.',
    image: filterPure,
  },
];

const homeFilterSpecifications: ProductSpecification[] = [
  {
    label: 'Product Type',
    value: 'Home Water Filtration',
  },
  {
    label: 'Application',
    value: 'Household',
  },
  {
    label: 'Filtration',
    value: 'Multi-Stage Filtration',
  },
  {
    label: 'Operation',
    value: 'Home Use',
  },
];

const product001: Product = {
  id: 'product-001',
  name: 'SAAT Water Vending Machine',
  category: 'water-vending',
  description:
    'SAAT Water Vending Machine is an automatic purified water vending machine featuring a 7-stage RO water filtration system. It provides convenient access to purified drinking water 24 hours a day and supports KHQR and Cambodian cash payments.',
  image: waterVendingOne,
  images: [waterVendingOne, waterVending1Back, waterVending1People],
  price: '$1,500',
  originalPrice: '$1,700',
  isNew: true,
  features: [...waterVendingFeatures, 'Purified water with pH 7.24'],
  benefits: waterVendingBenefits,
  technology:
    'The SAAT Water Vending Machine uses a multi-stage reverse osmosis water purification system. Water passes through sediment, carbon, RO, post-filtration, and final treatment stages before purified water is delivered through the automated dispensing system.',
  processSteps: waterVendingProcessSteps,
  filters: waterVendingFilters,
  specifications: [
    {
      label: 'Product Type',
      value: 'Water Vending Machine',
    },
    {
      label: 'Application',
      value: 'Commercial / Community',
    },
    {
      label: 'Filtration System',
      value: '7-Stage RO Filtration',
    },
    {
      label: 'Water pH',
      value: 'pH 7.24',
    },
    {
      label: 'Production Capacity',
      value: 'Up to 1,600 Liters / Day',
    },
    {
      label: 'Operation',
      value: 'Self-Service / 24 Hours',
    },
    {
      label: 'Payment Methods',
      value: 'KHQR + Cambodian Cash',
    },
    {
      label: 'Height',
      value: '170 cm',
    },
    {
      label: 'Length',
      value: '78 cm',
    },
  ],
  specificationImage: productImage,
  filterImage: filterImage,
  shopUrl: '',
};

const product002: Product = {
  id: 'product-002',
  name: 'Commercial Water Purifier',
  category: 'water-vending',
  description:
    'A high-performance water purification and vending solution built for busy commercial and community locations requiring dependable purification and convenient self-service water dispensing.',
  image: waterVendingTwo,
  images: [waterVendingTwo, waterVending2Back, waterVending2People],
  price: '$1,500',
  originalPrice: '$1,700',
  features: [
    '7-stage RO water filtration system',
    'High-capacity water dispensing',
    'Production capacity of up to 1,600 liters per day',
    '24-hour self-service operation',
    'KHQR and Cambodian cash payment',
    'Durable commercial-ready design',
    'Easy filter maintenance',
  ],
  benefits: [
    {
      title: 'Commercial Water Solution',
      description:
        'Designed for locations that need reliable access to purified water throughout the day.',
    },
    {
      title: 'High-Capacity Operation',
      description:
        'The system supports high-volume purified water production for busy locations.',
    },
    {
      title: 'Self-Service Convenience',
      description:
        'Customers can access purified water through an automated self-service experience.',
    },
    {
      title: 'Flexible Payment',
      description:
        'Supports KHQR and Cambodian cash payment methods for convenient purchasing.',
    },
  ],
  technology:
    'The Commercial Water Purifier uses a multi-stage RO purification system that combines pre-filtration, carbon treatment, reverse osmosis, post-filtration, and final treatment to produce purified water for commercial use.',
  processSteps: waterVendingProcessSteps,
  filters: waterVendingFilters,
  specifications: [
    {
      label: 'Product Type',
      value: 'Commercial Water Purifier',
    },
    {
      label: 'Application',
      value: 'Commercial / Community',
    },
    {
      label: 'Filtration System',
      value: '7-Stage RO Filtration',
    },
    {
      label: 'Production Capacity',
      value: 'Up to 1,600 Liters / Day',
    },
    {
      label: 'Operation',
      value: 'Self-Service / 24 Hours',
    },
    {
      label: 'Payment Methods',
      value: 'KHQR + Cambodian Cash',
    },
  ],
  specificationImage: productImage,
  filterImage: filterImage,
  shopUrl: '',
};

const product003: Product = {
  id: 'product-003',
  name: 'Commercial Kiosk S2',
  category: 'water-vending',
  description:
    'Commercial Kiosk S2 is a self-service water vending solution designed to provide convenient access to purified drinking water in communities, residential areas, schools, and other high-demand locations.',
  image: waterVendingThree,
  images: [waterVendingThree, waterVending2Back, waterVending3People],
  price: '$1,500',
  originalPrice: '$1,700',
  isNew: true,
  features: [
    '7-stage RO water purification system',
    '24-hour automatic operation',
    'High-demand community water solution',
    'KHQR payment support',
    'Cambodian cash payment support',
    'Up to 1,600 liters daily production',
    'Designed for convenient water refilling',
  ],
  benefits: [
    {
      title: 'Community Water Access',
      description:
        'Provides convenient access to purified water for residential and community locations.',
    },
    {
      title: 'Automated Operation',
      description:
        'The self-service design allows customers to access water without requiring staff assistance.',
    },
    {
      title: 'Business Opportunity',
      description:
        'The automated vending model can support water-selling businesses with reduced daily supervision.',
    },
    {
      title: 'Reduced Plastic Waste',
      description:
        'Refillable water access can help reduce dependence on single-use plastic bottles.',
    },
  ],
  technology:
    'Commercial Kiosk S2 uses a seven-stage RO water purification process. Multiple filtration stages progressively treat incoming water before the final purified water is dispensed to customers.',
  processSteps: waterVendingProcessSteps,
  filters: waterVendingFilters,
  specifications: [
    {
      label: 'Product Type',
      value: 'Water Vending Kiosk',
    },
    {
      label: 'Application',
      value: 'Community / Commercial',
    },
    {
      label: 'Filtration System',
      value: '7-Stage RO Filtration',
    },
    {
      label: 'Production Capacity',
      value: '1,600 Liters / Day',
    },
    {
      label: 'Operation',
      value: '24-Hour Self-Service',
    },
    {
      label: 'Payment Methods',
      value: 'KHQR + Cambodian Cash',
    },
  ],
  specificationImage: productImage,
  filterImage: filterImage,
  shopUrl: '',
};

const product004: Product = {
  id: 'product-004',
  name: 'Industrial Purifier X',
  category: 'water-vending',
  description:
    'A high-capacity water purification system designed for demanding commercial and industrial applications requiring reliable filtration and consistent purified water output.',
  image: waterVendingFour,
  images: [waterVendingFour, waterVending4Back, waterVending4People],
  price: '$1,500',
  originalPrice: '$1,700',
  features: [
    'Advanced 7-stage RO purification',
    'High-capacity water treatment',
    'Designed for commercial applications',
    'Reliable continuous operation',
    'Multi-stage filtration',
    'Easy maintenance access',
    'Durable system design',
  ],
  benefits: [
    {
      title: 'High-Capacity Purification',
      description:
        'Designed for applications requiring a reliable supply of purified water.',
    },
    {
      title: 'Advanced Filtration',
      description:
        'Multiple filtration stages work together to provide comprehensive water treatment.',
    },
    {
      title: 'Commercial Reliability',
      description:
        'Built around a structured purification process suitable for demanding environments.',
    },
    {
      title: 'Simplified Maintenance',
      description:
        'The multi-stage system makes routine filter inspection and replacement easier to manage.',
    },
  ],
  technology:
    'Industrial Purifier X combines pre-filtration, carbon filtration, reverse osmosis, fine filtration, post-filtration, and final treatment into a complete multi-stage purification process.',
  processSteps: waterVendingProcessSteps,
  filters: waterVendingFilters,
  specifications: [
    {
      label: 'Product Type',
      value: 'Industrial Water Purifier',
    },
    {
      label: 'Application',
      value: 'Commercial / Industrial',
    },
    {
      label: 'Filtration System',
      value: '7-Stage RO Filtration',
    },
    {
      label: 'Water pH',
      value: 'pH 7.24',
    },
    {
      label: 'Production Capacity',
      value: 'Up to 1,600 Liters / Day',
    },
    {
      label: 'Operation',
      value: 'Continuous / Automated',
    },
  ],
  specificationImage: productImage,
  filterImage: filterImage,
  shopUrl: '',
};

const product005: Product = {
  id: 'product-005',
  name: 'Home Filtration System',
  category: 'home-filter',
  description:
    'A compact water filtration solution designed to provide clean and reliable drinking water for everyday household use.',
  image: householdMachine,
  images: [householdMachine, householdMachine1Part, householdMachine1Water],
  price: '$1,500',
  originalPrice: '$1,700',
  features: ['Compact home design', ...homeFilterFeatures],
  benefits: homeFilterBenefits,
  technology:
    'The Home Filtration System combines multiple filtration stages to help improve the quality, taste, and clarity of household drinking water.',
  processSteps: homeFilterProcessSteps,
  filters: homeFilterFilters,
  specifications: [
    ...homeFilterSpecifications,
    {
      label: 'Filtration Stages',
      value: '3-Stage Filtration',
    },
    {
      label: 'Installation',
      value: 'Compact Installation',
    },
    {
      label: 'Maintenance',
      value: 'Easy Filter Replacement',
    },
  ],
  specificationImage: product1Image,
  filterImage: filter1Image,
  shopUrl: '',
};

const product006: Product = {
  id: 'product-006',
  name: 'Compact Flow 3',
  category: 'home-filter',
  description:
    'A compact purification system designed for convenient everyday drinking water use in homes and other small spaces.',
  image: householdFilter,
  images: [householdFilter, householdMachine2Part, householdMachine1Water],
  price: '$1,500',
  originalPrice: '$1,700',
  features: [
    'Compact design',
    'Convenient daily operation',
    'Multi-stage filtration',
    'Space-saving installation',
    'Designed for household use',
    'Easy maintenance',
  ],
  benefits: [
    {
      title: 'Space-Saving Design',
      description:
        'Compact construction makes the system suitable for homes with limited installation space.',
    },
    {
      title: 'Everyday Purification',
      description:
        'Designed to provide convenient purified water for daily household use.',
    },
    {
      title: 'Easy Maintenance',
      description:
        'Designed to simplify regular filter replacement and maintenance.',
    },
  ],
  technology:
    'Compact Flow 3 provides a compact multi-stage water treatment solution. Sediment, carbon, and fine filtration stages work together to improve water quality for everyday household use.',
  processSteps: [
    {
      number: '01',
      title: 'Sediment Filtration',
      description:
        'The first filtration stage helps reduce dirt, sand, rust, and suspended particles from incoming water.',
    },
    {
      number: '02',
      title: 'Carbon Filtration',
      description:
        'Activated carbon filtration helps reduce chlorine, odors, and unwanted taste from the water.',
    },
    {
      number: '03',
      title: 'Fine Filtration',
      description:
        'The fine filtration stage provides additional treatment to further improve water clarity and quality.',
    },
    {
      number: '04',
      title: 'Final Delivery',
      description:
        'After passing through the filtration stages, the treated water is delivered for convenient household use.',
    },
  ],
  filters: [
    {
      name: 'Sediment Filter',
      type: 'Pre-Filtration',
      stage: 'Pre-Filtration',
      purpose:
        'Helps reduce suspended particles, dirt, and sediment from incoming water.',
      image: filterSamsung,
    },
    {
      name: 'Carbon Filter',
      type: 'Carbon Filtration',
      stage: 'Carbon Filtration',
      purpose: 'Helps reduce chlorine, unwanted odors, and taste.',
      image: filterLG,
    },
    {
      name: 'Fine Filter',
      type: 'Final Filtration',
      stage: 'Fine Filtration',
      purpose:
        'Provides an additional filtration stage before the water is used.',
      image: filterPure,
    },
  ],
  specifications: [
    {
      label: 'Product Type',
      value: 'Compact Home Filter',
    },
    {
      label: 'Application',
      value: 'Household',
    },
    {
      label: 'Design',
      value: 'Compact',
    },
    {
      label: 'Filtration',
      value: 'Multi-Stage Filtration',
    },
    {
      label: 'Maintenance',
      value: 'Easy Filter Replacement',
    },
  ],
  specificationImage: product2Image,
  filterImage: filter2Image,
  shopUrl: '',
};

const product007: Product = {
  id: 'product-007',
  name: 'SAAT Home Pro',
  category: 'home-filter',
  description:
    'A home water purification solution designed to deliver convenient and consistent filtered drinking water while combining purification with easy water dispensing.',
  image: waterDispenser,
  images: [waterDispenser, householdMachine3Part, householdMachine3Water],
  price: '$1,500',
  originalPrice: '$1,700',
  isNew: true,
  features: [
    'Modern home design',
    'Convenient drinking water dispensing',
    'Multi-stage filtration',
    'Reverse osmosis purification',
    'Easy operation',
    'Designed for everyday household use',
    'Space-efficient design',
  ],
  benefits: [
    {
      title: 'Modern Home Solution',
      description:
        'Designed to provide a modern and convenient drinking water solution for households.',
    },
    {
      title: 'Convenient Dispensing',
      description:
        'Combines water purification with convenient water dispensing for everyday use.',
    },
    {
      title: 'Consistent Filtration',
      description:
        'Uses multiple filtration stages to support consistent water purification.',
    },
  ],
  technology:
    'SAAT Home Pro combines pre-filtration, activated carbon, reverse osmosis, and post-carbon treatment to provide a complete household water purification and dispensing solution.',
  processSteps: [
    {
      number: '01',
      title: 'Sediment Filtration',
      description:
        'The sediment stage helps reduce suspended particles and protects the following filtration stages.',
    },
    {
      number: '02',
      title: 'Activated Carbon',
      description:
        'Carbon filtration helps reduce chlorine, odors, and unwanted taste.',
    },
    {
      number: '03',
      title: 'Reverse Osmosis',
      description:
        'The RO membrane helps reduce dissolved impurities through membrane filtration.',
    },
    {
      number: '04',
      title: 'Post Carbon',
      description:
        'The final carbon stage helps improve the taste of treated water before dispensing.',
    },
  ],
  filters: [
    {
      name: 'Sediment Filter',
      type: 'Pre-Filtration',
      stage: 'Pre-Filtration',
      purpose: 'Helps reduce suspended particles and sediment.',
      image: filterSamsung,
    },
    {
      name: 'Activated Carbon',
      type: 'Carbon Filtration',
      stage: 'Carbon Filtration',
      purpose: 'Helps reduce chlorine, odors, and unwanted taste.',
      image: filterLG,
    },
    {
      name: 'RO Membrane',
      type: 'Reverse Osmosis',
      stage: 'Reverse Osmosis',
      purpose: 'Helps reduce dissolved impurities through membrane filtration.',
      image: filterMist,
    },
    {
      name: 'Post Carbon',
      type: 'Final Filtration',
      stage: 'Post-Filtration',
      purpose: 'Helps improve the taste of treated water.',
      image: filterLG,
    },
  ],
  specifications: [
    {
      label: 'Product Type',
      value: 'Home Water Purifier',
    },
    {
      label: 'Application',
      value: 'Household',
    },
    {
      label: 'Filtration',
      value: 'Multi-Stage RO Filtration',
    },
    {
      label: 'Operation',
      value: 'Automatic',
    },
    {
      label: 'Water Dispensing',
      value: 'Integrated',
    },
  ],
  specificationImage: product3Image,
  filterImage: filter3Image,
  shopUrl: '',
};

const product008: Product = {
  id: 'product-008',
  name: 'Home Pure Water System',
  category: 'home-filter',
  description:
    'A household filtration system designed for everyday clean water needs with a compact installation design suitable for modern homes.',
  image: householdFilterMachine,
  images: [
    householdFilterMachine,
    householdMachine4Part,
    householdMachine4Water,
  ],
  price: '$1,500',
  originalPrice: '$1,700',
  features: [
    'Compact installation',
    'Household water purification',
    'Multi-stage filtration',
    'Convenient everyday use',
    'Easy maintenance',
    'Space-saving design',
  ],
  benefits: [
    {
      title: 'Household Purification',
      description:
        'Designed to support clean drinking water needs in everyday household environments.',
    },
    {
      title: 'Compact Installation',
      description:
        'The compact design helps make installation easier in household spaces.',
    },
    {
      title: 'Easy Maintenance',
      description:
        'Designed for convenient filter maintenance and replacement.',
    },
  ],
  technology:
    'Home Pure Water System provides a household-focused water treatment process using sediment, carbon, and fine filtration stages to support convenient everyday water purification.',
  processSteps: homeFilterProcessSteps,
  filters: [
    {
      name: 'Sediment Filter',
      type: 'Pre-Filtration',
      stage: 'Pre-Filtration',
      purpose: 'Helps reduce suspended particles and sediment.',
      image: filterSamsung,
    },
    {
      name: 'Carbon Filter',
      type: 'Carbon Filtration',
      stage: 'Carbon Filtration',
      purpose: 'Helps reduce chlorine, odors, and unwanted taste.',
      image: filterLG,
    },
    {
      name: 'Fine Filter',
      type: 'Final Filtration',
      stage: 'Fine Filtration',
      purpose: 'Provides an additional filtration stage.',
      image: filterPure,
    },
  ],
  specifications: [
    {
      label: 'Product Type',
      value: 'Home Water Filtration',
    },
    {
      label: 'Application',
      value: 'Household',
    },
    {
      label: 'Design',
      value: 'Compact',
    },
    {
      label: 'Filtration',
      value: 'Multi-Stage Filtration',
    },
    {
      label: 'Maintenance',
      value: 'Filter Replacement',
    },
  ],
  specificationImage: product4Image,
  filterImage: filter4Image,
  shopUrl: '',
};

const product009: Product = {
  id: 'product-009',
  name: 'Replacement Filter Pack',
  category: 'replacement-filter',
  description:
    'Replacement filter cartridges designed to support consistent water purification performance and routine maintenance of compatible water treatment systems.',
  image: filterSamsung,
  images: [
    filterSamsung,
    filterSamsungBox,
    filterSamsungBox1,
    filterSamsungBox2,
  ],
  price: '$1,500',
  originalPrice: '$1,700',
  features: [
    'Replacement filter cartridges',
    'Easy maintenance',
    'Designed for compatible water purification systems',
    'Supports consistent filtration performance',
    'Convenient replacement',
  ],
  benefits: [
    {
      title: 'Convenient Replacement',
      description:
        'Designed to make routine filter replacement more convenient.',
    },
    {
      title: 'System Maintenance',
      description:
        'Supports regular maintenance of compatible water purification systems.',
    },
    {
      title: 'Consistent Performance',
      description:
        'Regular replacement helps maintain the intended filtration performance of compatible systems.',
    },
  ],
  technology:
    'Replacement filter cartridges support the individual filtration stages of compatible water purification systems and help maintain consistent filtration performance over time.',
  processSteps: [
    {
      number: '01',
      title: 'Filter Inspection',
      description:
        'The existing filter is inspected to determine whether replacement is required.',
    },
    {
      number: '02',
      title: 'Filter Removal',
      description:
        'The used cartridge is removed from the compatible purification system.',
    },
    {
      number: '03',
      title: 'New Filter Installation',
      description:
        'A compatible replacement cartridge is installed into the system.',
    },
    {
      number: '04',
      title: 'System Check',
      description:
        'The system is checked after replacement to confirm proper operation.',
    },
  ],
  filters: [
    {
      name: 'Replacement Cartridge',
      type: 'Filter Cartridge',
      stage: 'Compatible Filtration Stage',
      purpose:
        'Supports regular filter replacement and water purification system maintenance.',
      image: filterSamsung,
    },
  ],
  specifications: [
    {
      label: 'Product Type',
      value: 'Replacement Filter Pack',
    },
    {
      label: 'Application',
      value: 'Water Purification Systems',
    },
    {
      label: 'Filter Type',
      value: 'Replacement Cartridge',
    },
    {
      label: 'Filtration Stage',
      value: 'Compatible System Stage',
    },
    {
      label: 'Maintenance',
      value: 'Replacement',
    },
  ],
  specificationImage: productFilter,
  filterImage: filter,
  shopUrl: '',
};

const product010: Product = {
  id: 'product-010',
  name: 'Carbon Filter',
  category: 'replacement-filter',
  description:
    'A replacement activated carbon filter designed to support effective water purification by helping reduce chlorine, odors, and unwanted taste.',
  image: filterLG,
  images: [filterLG, filterLGBox, filterLGBox1, filterLGBox2],
  price: '$1,500',
  originalPrice: '$1,700',
  features: [
    'Activated carbon filtration',
    'Replacement cartridge',
    'Helps reduce chlorine',
    'Helps improve water taste',
    'Helps reduce odors',
    'Easy filter replacement',
  ],
  benefits: [
    {
      title: 'Improve Water Taste',
      description:
        'Activated carbon filtration helps reduce chlorine, odors, and unwanted taste.',
    },
    {
      title: 'Easy Replacement',
      description: 'Designed for convenient routine filter replacement.',
    },
    {
      title: 'Support System Performance',
      description:
        'Regular carbon filter replacement helps maintain the filtration performance of compatible systems.',
    },
  ],
  technology:
    'Activated carbon filtration is commonly used as a water treatment stage to help reduce chlorine, odors, and unwanted taste from treated water.',
  processSteps: [
    {
      number: '01',
      title: 'Water Enters Filter',
      description:
        'Incoming water passes through the activated carbon filter cartridge.',
    },
    {
      number: '02',
      title: 'Carbon Treatment',
      description:
        'Activated carbon helps reduce chlorine, odors, and unwanted taste.',
    },
    {
      number: '03',
      title: 'Water Conditioning',
      description:
        'The treated water continues toward the following filtration stages.',
    },
    {
      number: '04',
      title: 'Final Delivery',
      description:
        'The filtered water continues through the compatible purification system.',
    },
  ],
  filters: [
    {
      name: 'Activated Carbon',
      type: 'Carbon Filtration',
      stage: 'Carbon Filtration',
      purpose: 'Helps reduce chlorine, odors, and unwanted taste.',
      image: filterLG,
    },
  ],
  specifications: [
    {
      label: 'Product Type',
      value: 'Carbon Filter',
    },
    {
      label: 'Application',
      value: 'Water Purification',
    },
    {
      label: 'Filter Type',
      value: 'Activated Carbon',
    },
    {
      label: 'Filtration Stage',
      value: 'Carbon Filtration',
    },
    {
      label: 'Filtration Purpose',
      value: 'Chlorine / Odor / Taste Reduction',
    },
    {
      label: 'Maintenance',
      value: 'Replacement',
    },
  ],
  specificationImage: productFilter,
  filterImage: filter,
  shopUrl: '',
};

const product011: Product = {
  id: 'product-011',
  name: 'Sediment Filter',
  category: 'replacement-filter',
  description:
    'A sediment filter designed to help remove suspended particles, dirt, sand, and sediment while providing an initial filtration stage for compatible purification systems.',
  image: filterPure,
  images: [filterPure, filterPureBox, filterPureBox1, filterPureBox2],
  price: '$1,500',
  originalPrice: '$1,700',
  features: [
    'Sediment filtration',
    'Replacement cartridge',
    'Helps remove suspended particles',
    'Helps reduce dirt and sand',
    'Protects downstream filters',
    'Easy maintenance',
  ],
  benefits: [
    {
      title: 'Particle Filtration',
      description:
        'Helps reduce suspended particles, dirt, sand, and sediment from water.',
    },
    {
      title: 'Protects Other Filters',
      description:
        'Provides an initial filtration stage that can help protect downstream filtration components.',
    },
    {
      title: 'Easy Maintenance',
      description:
        'The replacement cartridge is designed to support routine purification system maintenance.',
    },
  ],
  technology:
    'Sediment filtration provides an initial mechanical filtration stage designed to help reduce suspended particles before water reaches later filtration stages.',
  processSteps: [
    {
      number: '01',
      title: 'Water Inlet',
      description: 'Incoming water enters the sediment filter cartridge.',
    },
    {
      number: '02',
      title: 'Particle Filtration',
      description:
        'The filter media helps trap suspended particles such as dirt, sand, and sediment.',
    },
    {
      number: '03',
      title: 'Pre-Treatment',
      description:
        'Filtered water continues toward the following purification stages.',
    },
    {
      number: '04',
      title: 'Downstream Protection',
      description:
        'The initial filtration stage helps protect later filtration components.',
    },
  ],
  filters: [
    {
      name: 'Sediment Filter',
      type: 'Mechanical Filtration',
      stage: 'Pre-Filtration',
      purpose: 'Helps reduce suspended particles, dirt, sand, and sediment.',
      image: filterPure,
    },
  ],
  specifications: [
    {
      label: 'Product Type',
      value: 'Sediment Filter',
    },
    {
      label: 'Application',
      value: 'Water Purification',
    },
    {
      label: 'Filter Type',
      value: 'Sediment / Mechanical Filtration',
    },
    {
      label: 'Filtration Stage',
      value: 'Pre-Filtration',
    },
    {
      label: 'Filtration Purpose',
      value: 'Suspended Particle Reduction',
    },
    {
      label: 'Maintenance',
      value: 'Replacement',
    },
  ],
  specificationImage: productFilter,
  filterImage: filter,
  shopUrl: '',
};

const product012: Product = {
  id: 'product-012',
  name: 'RO Membrane Filter',
  category: 'replacement-filter',
  description:
    'A replacement reverse osmosis membrane designed to support effective water purification by helping reduce dissolved impurities in compatible RO water treatment systems.',
  image: filterMist,
  images: [filterMist, filterMistBox, filterMistBox1, filterMistBox2],
  price: '$1,500',
  originalPrice: '$1,700',
  isNew: true,
  features: [
    'Reverse osmosis membrane',
    'Replacement component',
    'Fine membrane filtration',
    'Supports water purification',
    'Helps reduce dissolved impurities',
    'Designed for compatible RO systems',
  ],
  benefits: [
    {
      title: 'Reverse Osmosis Filtration',
      description:
        'The RO membrane provides an important stage in the water purification process.',
    },
    {
      title: 'Dissolved Impurity Reduction',
      description:
        'The semi-permeable membrane helps reduce dissolved impurities from treated water.',
    },
    {
      title: 'Replacement Component',
      description:
        'Designed to replace compatible RO membranes as part of routine system maintenance.',
    },
  ],
  technology:
    'Reverse osmosis uses a semi-permeable membrane as part of the purification process. Water is passed through the membrane under pressure to help reduce dissolved impurities.',
  processSteps: [
    {
      number: '01',
      title: 'Pre-Treated Water',
      description:
        'Water enters the RO membrane after passing through the system pre-filtration stages.',
    },
    {
      number: '02',
      title: 'Membrane Filtration',
      description:
        'Pressure forces water through the semi-permeable RO membrane.',
    },
    {
      number: '03',
      title: 'Impurity Reduction',
      description:
        'The membrane helps reduce dissolved impurities from the treated water.',
    },
    {
      number: '04',
      title: 'Purified Water',
      description:
        'The treated water continues to the post-filtration and final treatment stages.',
    },
  ],
  filters: [
    {
      name: 'RO Membrane',
      type: 'Reverse Osmosis',
      stage: 'Reverse Osmosis',
      purpose: 'Helps reduce dissolved impurities through membrane filtration.',
      image: filterMist,
    },
  ],
  specifications: [
    {
      label: 'Product Type',
      value: 'RO Membrane Filter',
    },
    {
      label: 'Application',
      value: 'RO Water Purification Systems',
    },
    {
      label: 'Filter Type',
      value: 'Reverse Osmosis',
    },
    {
      label: 'Filtration Stage',
      value: 'Reverse Osmosis',
    },
    {
      label: 'Filtration Purpose',
      value: 'Dissolved Impurity Reduction',
    },
    {
      label: 'Maintenance',
      value: 'Replacement',
    },
  ],
  specificationImage: productFilter,
  filterImage: filter,
  shopUrl: '',
};

export const mockProducts: Product[] = [
  product001,
  product011,
  product003,
  product008,
  product009,
  product006,
  product007,
  product004,
  product005,
  product010,
  product002,
  product012,
];
