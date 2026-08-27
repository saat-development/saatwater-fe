import { useSearchParams } from 'react-router-dom';

import ProductHero from '../../components/marketplace/ProductHero';
import ProductCatalog from '../../components/marketplace/ProductCatalog';

export default function Marketplace() {
  const [searchParams] = useSearchParams();

  const category = searchParams.get('category') ?? 'all';

  return (
    <>
      <ProductHero />
      <ProductCatalog key={category} />
    </>
  );
}
