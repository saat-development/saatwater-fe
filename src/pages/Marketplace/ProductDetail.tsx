import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';

import { useLanguage } from '../../contexts/LanguageContext';
import { useCatalog } from '../../hooks/useCatalog';
import { useProductDetail } from '../../hooks/useProductDetail';
import { useAnalytics } from '../../hooks/useAnalytics';
import { applySeoToDocument } from '../../hooks/useSeo';
import { getProductContentKeyForProduct } from '../../utils/productContent';
import type { PublicSeo } from '../../api/publicSeo';

import ProductDetailHero from '../../components/product-detail/ProductDetailHero';
import ProductFeatures from '../../components/product-detail/ProductFeatures';
import ProductBenefits from '../../components/product-detail/ProductBenefits';
import ProductTechnology from '../../components/product-detail/ProductTechnology';
import ProductFilters from '../../components/product-detail/ProductFilters';
import RelatedProducts from '../../components/product-detail/RelatedProducts';
import ProductDetailCTA from '../../components/product-detail/ProductDetailCTA';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { language, t } = useLanguage();
  const { trackEvent } = useAnalytics();

  const {
    data: product,
    isLoading: isProductLoading,
    isError: isProductError,
  } = useProductDetail(id);

  const { data: catalog, isLoading: isCatalogLoading } = useCatalog();

  const lastTrackedProductId = useRef<string | null>(null);

  useEffect(() => {
    if (!product || lastTrackedProductId.current === product.id) {
      return;
    }

    lastTrackedProductId.current = product.id;
    trackEvent('PRODUCT_VIEW', { productId: product.id, name: product.name });
  }, [product, trackEvent]);

  useEffect(() => {
    if (!product) {
      // Loading or not-found: reset to the site defaults instead of leaving
      // a previously visited page's title/description/OG/canonical/robots
      // showing on this route.
      applySeoToDocument(null);
      return;
    }

    // Mirrors the name/description resolution in `detailProduct` below
    // (mock products have a placeholder `name` equal to their `id`), so the
    // head reflects what's actually shown on the page instead of a raw id
    // like "product-001".
    const contentKey = getProductContentKeyForProduct(product);
    const content = contentKey ? t.products[contentKey] : undefined;
    const resolvedName =
      product.name === product.id
        ? (content?.name ?? product.name)
        : product.name;
    const resolvedDescription =
      product.description || content?.description || null;

    // product.image is an absolute URL from the real SaatMenu backend, but a
    // relative local asset path (e.g. "/images/hero-machine.png") for the
    // offline mock fallback catalog — resolve the relative case against this
    // frontend's own origin so og:image is never a broken/invalid URL.
    const ogImageUrl = product.image
      ? /^https?:\/\//i.test(product.image)
        ? product.image
        : `${window.location.origin}${product.image}`
      : null;

    const productSeo: PublicSeo = {
      project: 'WATER',
      pagePath: `/products/${product.id}`,
      language,
      slug: null,
      // No CMS entry exists for product detail pages (see useSeo.ts), so
      // this must come from the product itself, like openGraphTitle below.
      metaTitle: resolvedName,
      metaDescription: resolvedDescription,
      openGraphTitle: resolvedName,
      openGraphDescription: resolvedDescription,
      openGraphImageUrl: ogImageUrl,
      canonicalUrl: `${window.location.origin}/products/${product.id}`,
      robotsIndex: true,
      robotsFollow: true,
      includeInSitemap: false,
    };

    applySeoToDocument(productSeo);
  }, [product, language, t]);

  if (isProductLoading) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#D9E8FF] border-t-[#247D72]" />

          <p className="mt-4 text-sm text-slate-500">Loading product...</p>
        </div>
      </section>
    );
  }

  if (!product || isProductError) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#247D72]">
            Product Not Found
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            The product you are looking for does not exist.
          </p>

          <Link
            to="/products#products"
            className="mt-6 inline-flex rounded-xl bg-[#247D72] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#247D72]"
          >
            {t.productDetail.backToProducts}
          </Link>
        </div>
      </section>
    );
  }

  /**
   * Map the mock product ID to the existing frontend translation content.
   *
   * Example:
   * product-001 -> product001
   *
   * Only mock fallback products (see product.service.ts) use this local
   * marketing content. A real backend product whose id happens to match a
   * legacy mock id (product-001..012) must not be filled in with this
   * content — the backend not providing features/benefits/technology/etc.
   * means the product genuinely has none, not that the mock copy applies.
   */
  const contentKey = getProductContentKeyForProduct(product);
  const content = contentKey ? t.products[contentKey] : undefined;
  const detailProduct = {
    ...product,
    name:
      product.name === product.id
        ? (content?.name ?? product.name)
        : product.name,
    description: product.description || content?.description || '',
    features: product.features ?? content?.features,
    benefits: product.benefits ?? content?.benefits,
    technology: product.technology ?? content?.technology,
    processSteps: product.processSteps ?? content?.processSteps,
    filters: product.filters ?? content?.filters,
    specifications: product.specifications ?? content?.specifications,
  };

  /**
   * Find related products from the catalog.
   *
   * useCatalog() uses the backend API first and falls back
   * to mockProducts if the API request fails.
   */
  const relatedProducts =
    catalog?.products
      ?.filter((item) => item.id !== product.id)
      .filter((item) => {
        if (product.categoryId && item.categoryId) {
          return item.categoryId === product.categoryId;
        }

        return (
          Boolean(item.categoryName) &&
          Boolean(product.categoryName) &&
          item.categoryName === product.categoryName
        );
      })
      .slice(0, 4) ?? [];

  return (
    <>
      <ProductDetailHero key={detailProduct.id} product={detailProduct} />

      <ProductFeatures product={detailProduct} />

      <ProductBenefits product={detailProduct} />

      <ProductTechnology product={detailProduct} />

      <ProductFilters product={detailProduct} />

      <RelatedProducts products={isCatalogLoading ? [] : relatedProducts} />

      <ProductDetailCTA />
    </>
  );
}
