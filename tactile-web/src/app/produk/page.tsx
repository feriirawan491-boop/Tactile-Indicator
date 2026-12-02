import { getI18n } from "@/i18n/server";
import Link from "next/link";
import { featuredProductSlugs } from "@/data/home";
import { getCatalog } from "@/data/catalog";
import {
  normalizeFilters,
  filterProducts,
  catalogUrl,
  isDemoQuery,
} from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
import { ProductFilters } from "@/components/product/ProductFilters";
import { ProductGrid } from "@/components/product/ProductGrid";
import type { SearchQuery } from "@/types/product";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<SearchQuery>;
}) {
  const query = await searchParams;
  return pageMetadata(
    "Katalog Tactile Indicator",
    "Bandingkan guiding block beton, granit, keramik, PVC, karet, serta pelat, stud, dan strip stainless steel.",
    "/produk",
    { draft: Object.values(query).some(Boolean) },
  );
}

export default async function Catalog({
  searchParams,
}: {
  searchParams: Promise<SearchQuery>;
}) {
  const { t, href } = await getI18n();
  const query = await searchParams;
  const demo = isDemoQuery(query);
  const { products, materials } = getCatalog(demo);
  const filters = normalizeFilters(
    query,
    materials.map((m) => m.slug),
  );
  const results = filterProducts(products, filters);
  if (!filters.urutan) {
    const rank = (slug: string) => {
      const position = featuredProductSlugs.indexOf(slug);
      return position === -1 ? featuredProductSlugs.length : position;
    };
    results.sort((a, b) => rank(a.slug) - rank(b.slug));
  }

  return (
    <div className="container">
      <header className="catalog-hero catalog-heading">
        <h1>{t("Katalog tactile indicator")}</h1>
        <p>
          {t(
            "Pelat, stud, dan strip stainless steel serta guiding block untuk proyek.",
          )}
        </p>
      </header>
      <div className="catalog-layout catalog-direct">
        <ProductFilters filters={filters} materials={materials} />
        <section
          id="catalog-results"
          className="catalog-results"
          aria-label={t("Hasil katalog")}
        >
          <div className="results-heading">
            <p aria-live="polite">
              <strong>{results.length}</strong> {t("produk ditemukan")}
            </p>
            {catalogUrl(filters) !== catalogUrl({ demo }) && (
              <Link
                className="text-link"
                href={href(catalogUrl({ demo }))}
                scroll={false}
              >
                {t("Reset semua")}
              </Link>
            )}
          </div>
          <ProductGrid
            products={results}
            demo={demo}
            filtered={products.length > 0}
            resetHref={catalogUrl({ demo })}
          />
        </section>
      </div>
      <nav
        className="category-links catalog-categories"
        aria-label={t("Kategori produk")}
      >
        <Link href={href("/produk/fungsi/guiding-block")}>
          {t("Pola garis (Guiding)")} →
        </Link>
        <Link href={href("/produk/fungsi/warning-block")}>
          {t("Pola titik (Warning)")} →
        </Link>
        {materials.map((material) => (
          <Link
            key={material.slug}
            href={href(`/produk/material/${material.slug}`)}
          >
            {t(material.name)} →
          </Link>
        ))}
      </nav>
    </div>
  );
}
