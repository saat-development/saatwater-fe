import { Link, useParams } from 'react-router-dom';

import { mockProducts } from '../../data/mockProducts';
import { useLanguage } from '../../contexts/LanguageContext';

import ProductDetailHero from '../../components/product-detail/ProductDetailHero';
import ProductFeatures from '../../components/product-detail/ProductFeatures';
import ProductBenefits from '../../components/product-detail/ProductBenefits';
import ProductTechnology from '../../components/product-detail/ProductTechnology';
import ProductFilters from '../../components/product-detail/ProductFilters';
import ProductSpecifications from '../../components/product-detail/ProductSpecifications';
import RelatedProducts from '../../components/product-detail/RelatedProducts';
import ProductDetailCTA from '../../components/product-detail/ProductDetailCTA';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { t } = useLanguage();

  const product = mockProducts.find((item) => item.id === id);

  if (!product) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#0F2F6D]">
            Product Not Found
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            The product you are looking for does not exist.
          </p>

          <Link
            to="/products#products"
            className="mt-6 inline-flex rounded-xl bg-[#0F2F6D] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#123F82]"
          >
            {t.productDetail.backToProducts}
          </Link>
        </div>
      </section>
    );
  }

  const content = t.products[product.translationKey];

  const relatedProducts = mockProducts
    .filter(
      (item) => item.category === product.category && item.id !== product.id
    )
    .slice(0, 3);

  return (
    <>
      <ProductDetailHero product={product} />

      <ProductFeatures product={product} />

      <ProductBenefits product={product} />

      <ProductTechnology product={product} />

      <ProductFilters product={product} />

      <ProductSpecifications
        specifications={content.specifications}
        image={product.specificationImage}
        imageAlt={`${content.name} ${t.productSpecifications.imageAlt}`}
        translationKey={product.translationKey}
      />

      {relatedProducts.length > 0 && (
        <RelatedProducts products={relatedProducts} />
      )}

      <ProductDetailCTA />
    </>
  );
}
