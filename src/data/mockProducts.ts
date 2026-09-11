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

import type { ProductTranslationKey } from '../types/cms';

export type ProductCategory =
  'water-vending' | 'home-filter' | 'replacement-filter';

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  category: ProductCategory;
  image: string;
  images: string[];
  price: string;
  originalPrice?: string;
  isNew?: boolean;
  translationKey: ProductTranslationKey;
  specificationImage?: string;
  filterImage?: string;
  specifications?: ProductSpecification[];
  shopUrl?: string;
}

const product001: Product = {
  id: 'product-001',
  category: 'water-vending',
  image: waterVendingOne,
  images: [waterVendingOne, waterVending1Back, waterVending1People],
  price: '$1,500',
  originalPrice: '$1,700',
  isNew: true,
  translationKey: 'product001',
  specificationImage: productImage,
  filterImage: filterImage,
  specifications: [
    {
      label: 'Water Purification',
      value: '7-Stage RO',
    },
    {
      label: 'pH Level',
      value: '7.24',
    },
    {
      label: 'Daily Capacity',
      value: 'Up to 1,600 L/day',
    },
    {
      label: 'Operation',
      value: '24h Self-Service',
    },
    {
      label: 'Payment',
      value: 'KHQR + Cambodian Cash',
    },
    {
      label: 'Dimensions',
      value: '170cm × 78cm',
    },
  ],
  shopUrl: '',
};

const product002: Product = {
  id: 'product-002',
  category: 'water-vending',
  image: waterVendingTwo,
  images: [waterVendingTwo, waterVending2Back, waterVending2People],
  price: '$1,500',
  originalPrice: '$1,700',
  translationKey: 'product002',
  specificationImage: productImage,
  filterImage: filterImage,
  specifications: [],
  shopUrl: '',
};

const product003: Product = {
  id: 'product-003',
  category: 'water-vending',
  image: waterVendingThree,
  images: [waterVendingThree, waterVending2Back, waterVending3People],
  price: '$1,500',
  originalPrice: '$1,700',
  isNew: true,
  translationKey: 'product003',
  specificationImage: productImage,
  filterImage: filterImage,
  specifications: [],
  shopUrl: '',
};

const product004: Product = {
  id: 'product-004',
  category: 'water-vending',
  image: waterVendingFour,
  images: [waterVendingFour, waterVending4Back, waterVending4People],
  price: '$1,500',
  originalPrice: '$1,700',
  translationKey: 'product004',
  specificationImage: productImage,
  filterImage: filterImage,
  specifications: [],
  shopUrl: '',
};

const product005: Product = {
  id: 'product-005',
  category: 'home-filter',
  image: householdMachine,
  images: [householdMachine, householdMachine1Part, householdMachine1Water],
  price: '$1,500',
  originalPrice: '$1,700',
  translationKey: 'product005',
  specificationImage: product1Image,
  filterImage: filter1Image,
  specifications: [],
  shopUrl: '',
};

const product006: Product = {
  id: 'product-006',
  category: 'home-filter',
  image: householdFilter,
  images: [householdFilter, householdMachine2Part, householdMachine1Water],
  price: '$1,500',
  originalPrice: '$1,700',
  translationKey: 'product006',
  specificationImage: product2Image,
  filterImage: filter2Image,
  specifications: [],
  shopUrl: '',
};

const product007: Product = {
  id: 'product-007',
  category: 'home-filter',
  image: waterDispenser,
  images: [waterDispenser, householdMachine3Part, householdMachine3Water],
  price: '$1,500',
  originalPrice: '$1,700',
  isNew: true,
  translationKey: 'product007',
  specificationImage: product3Image,
  filterImage: filter3Image,
  specifications: [],
  shopUrl: '',
};

const product008: Product = {
  id: 'product-008',
  category: 'home-filter',
  image: householdFilterMachine,
  images: [
    householdFilterMachine,
    householdMachine4Part,
    householdMachine4Water,
  ],
  price: '$1,500',
  originalPrice: '$1,700',
  translationKey: 'product008',
  specificationImage: product4Image,
  filterImage: filter4Image,
  specifications: [],
  shopUrl: '',
};

const product009: Product = {
  id: 'product-009',
  category: 'replacement-filter',
  image: filterSamsung,
  images: [
    filterSamsung,
    filterSamsungBox,
    filterSamsungBox1,
    filterSamsungBox2,
  ],
  price: '$1,500',
  originalPrice: '$1,700',
  translationKey: 'product009',
  specificationImage: productFilter,
  filterImage: filter,
  specifications: [],
  shopUrl: '',
};

const product010: Product = {
  id: 'product-010',
  category: 'replacement-filter',
  image: filterLG,
  images: [filterLG, filterLGBox, filterLGBox1, filterLGBox2],
  price: '$1,500',
  originalPrice: '$1,700',
  translationKey: 'product010',
  specificationImage: productFilter,
  filterImage: filter,
  specifications: [],
  shopUrl: '',
};

const product011: Product = {
  id: 'product-011',
  category: 'replacement-filter',
  image: filterPure,
  images: [filterPure, filterPureBox, filterPureBox1, filterPureBox2],
  price: '$1,500',
  originalPrice: '$1,700',
  translationKey: 'product011',
  specificationImage: productFilter,
  filterImage: filter,
  specifications: [],
  shopUrl: '',
};

const product012: Product = {
  id: 'product-012',
  category: 'replacement-filter',
  image: filterMist,
  images: [filterMist, filterMistBox, filterMistBox1, filterMistBox2],
  price: '$1,500',
  originalPrice: '$1,700',
  isNew: true,
  translationKey: 'product012',
  specificationImage: productFilter,
  filterImage: filter,
  specifications: [],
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
