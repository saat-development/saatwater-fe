import householdMachine from '../assets/images/products/household-machine.png';
import waterVending from '../assets/images/products/water-vending.png';
import householdFilter from '../assets/images/products/household-filter.png';
import waterDispenser from '../assets/images/products/water-dispenser.png';
import filterSamsung from '../assets/images/products/filter-samsung.png';

export type ProductCategory =
  'water-vending' | 'home-filter' | 'replacement-filter';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  image: string;
  price: string;
  isNew?: boolean;
}

export const mockProducts: Product[] = [
  {
    id: 'product-001',
    name: 'SAAT Water Vending',
    category: 'water-vending',
    description:
      'Commercial water vending equipment designed to provide convenient access to purified drinking water.',
    image: waterVending,
    price: '$299',
  },
  {
    id: 'product-002',
    name: 'Commercial Water Purifier',
    category: 'water-vending',
    description:
      'A commercial purification solution designed for reliable water treatment in high-demand environments.',
    image: waterVending,
    price: '$299',
  },
  {
    id: 'product-003',
    name: 'Commercial Kiosk S2',
    category: 'water-vending',
    description:
      'A self-service water vending solution designed for convenient purified water distribution.',
    image: waterVending,
    price: '$299',
    isNew: true,
  },
  {
    id: 'product-004',
    name: 'Industrial Purifier X',
    category: 'water-vending',
    description:
      'A high-capacity purification system designed for demanding commercial and industrial applications.',
    image: waterVending,
    price: '$299',
  },
  {
    id: 'product-005',
    name: 'Home Filtration System',
    category: 'home-filter',
    description:
      'A compact water filtration solution designed for clean and reliable drinking water at home.',
    image: householdMachine,
    price: '$299',
  },
  {
    id: 'product-006',
    name: 'Compact Flow 3',
    category: 'home-filter',
    description:
      'A compact purification system designed for convenient everyday drinking water use.',
    image: householdFilter,
    price: '$299',
  },
  {
    id: 'product-007',
    name: 'SAAT Home Pro',
    category: 'home-filter',
    description:
      'A home water purification solution designed to deliver convenient and consistent filtered drinking water.',
    image: waterDispenser,
    price: '$299',
    isNew: true,
  },
  {
    id: 'product-008',
    name: 'Home Pure Water System',
    category: 'home-filter',
    description:
      'A household filtration system designed for everyday clean water needs with a compact installation design.',
    image: householdMachine,
    price: '$299',
  },
  {
    id: 'product-009',
    name: 'Replacement Filter Pack',
    category: 'replacement-filter',
    description:
      'Replacement filter cartridges designed to support consistent water purification performance.',
    image: filterSamsung,
    price: '$299',
  },
  {
    id: 'product-010',
    name: 'Carbon Filter',
    category: 'replacement-filter',
    description:
      'A replacement carbon filter designed to support effective water purification and maintenance.',
    image: filterSamsung,
    price: '$299',
  },
  {
    id: 'product-011',
    name: 'Sediment Filter',
    category: 'replacement-filter',
    description:
      'A sediment filter designed to help remove suspended particles and protect downstream filtration components.',
    image: filterSamsung,
    price: '$299',
  },
  {
    id: 'product-012',
    name: 'RO Membrane Filter',
    category: 'replacement-filter',
    description:
      'A replacement reverse osmosis membrane designed to support effective water purification.',
    image: filterSamsung,
    price: '$299',
    isNew: true,
  },
];
