import { getI18n } from "@/i18n/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCatalog } from "@/data/catalog";
import { isDemoQuery, demoSuffix, catalogUrl } from "@/lib/catalog";
import { absoluteUrl } from "@/config/site";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProductInquiry } from "@/components/product/ProductInquiry";
import { productSpecTable } from "@/lib/product-specs";
import { ProductGrid } from "@/components/product/ProductGrid";
import type { SearchQuery } from "@/types/product";
type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<SearchQuery>;
};
async function resolve(props: Props) {
  const { slug } = await props.params;
  const query = await props.searchParams;
  const demo = isDemoQuery(query);
  const { products } = getCatalog(demo);
  return {
    demo,
    products,
    query,
    product: products.find((p) => p.slug === slug),
  };
}
export async function generateMetadata(props: Props) {
  const { product } = await resolve(props);
  return product
    ? pageMetadata(
        product.name,
        product.shortDescription,
        `/produk/${product.slug}`,
      )
    : {};
}
export default async function ProductDetail(props: Props) {
  const { t: tr, href: localizeHref } = await getI18n();

  const { demo, product, products, query } = await resolve(props);
  if (!product) notFound();
  const url = absoluteUrl(localizeHref(`/produk/${product.slug}`));
  const related = products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.functionType === product.functionType ||
          p.materialSlug === product.materialSlug),
    )
    .sort(
      (a, b) =>
        Number(b.shape === product.shape) - Number(a.shape === product.shape) ||
        Number(b.functionType === product.functionType) -
          Number(a.functionType === product.functionType),
    )
    .slice(0, 3);
  return (
    <div className="container">
      <JsonLd
        data={{
          "@type": "Product",
          name: tr(product.name),
          description: tr(product.shortDescription),
          url,
          image: product.image ? absoluteUrl(product.image.src) : undefined,
          material: product.materialLabel,
        }}
      />
      <Breadcrumbs
        label={product.name}
        parents={[{ label: "Produk", href: catalogUrl({ demo }) }]}
      />
      <ProductInquiry
        key={`${product.slug}:${typeof query.model === "string" ? query.model : ""}`}
        product={{
          slug: product.slug,
          name: product.name,
          shortDescription: product.shortDescription,
          image: product.image,
          imageKind: product.imageKind,
          sku: product.sku,
          variants: product.variants?.map(({ id, label, image }) => ({
            id,
            label,
            image,
          })),
        }}
        url={url}
        initialVariantId={
          typeof query.model === "string"
            ? query.model
            : product.preselectedVariantId
        }
        specs={productSpecTable(product)}
        specsByVariant={Object.fromEntries(
          (product.variants ?? []).map((variant) => [
            variant.id,
            productSpecTable(product, variant),
          ]),
        )}
      />
      <section className="section detail-education">
        <h2>{tr("Penggunaan dan pemasangan")}</h2>
        <div>
          {(product.applicationNotes ?? []).map((p) => (
            <p key={p}>{tr(p)}</p>
          ))}
          <Link
            className="text-link"
            href={localizeHref(`/produk/fungsi/${product.functionType}-block`)}
          >
            {tr("Pelajari fungsi")} {tr(product.functionType)} →
          </Link>
          <Link
            className="text-link"
            href={localizeHref(
              `/produk/material/${product.materialSlug}${demoSuffix(demo)}`,
            )}
          >
            {tr("Kenali material")} {tr(product.materialLabel)} →
          </Link>
          <Link
            className="text-link"
            href={localizeHref("/panduan/checklist-memilih-tactile-indicator")}
          >
            {tr("Checklist sebelum memilih →")}
          </Link>
        </div>
      </section>
      {related.length > 0 && (
        <section className="section">
          <h2>{tr("Produk terkait")}</h2>
          <ProductGrid products={related} demo={demo} />
        </section>
      )}
    </div>
  );
}
