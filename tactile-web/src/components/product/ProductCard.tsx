import { getI18n } from "@/i18n/server";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProductCardView } from "@/types/product";
import { demoSuffix } from "@/lib/catalog";
import { practicalSpecs } from "@/lib/product-specs";
import { rfqUrl } from "@/lib/rfq";
import { ProductImage } from "./ProductImage";

export async function ProductCard({
  product,
  demo = false,
}: {
  product: ProductCardView;
  demo?: boolean;
}) {
  const { t, href } = await getI18n();
  const detail = href(`/produk/${product.slug}${demoSuffix(demo)}`);
  const facts = practicalSpecs(product);
  const dimensions = (label: string) => /Ukuran|Diameter|Panjang/.test(label);
  const sample = product.variants?.flatMap((variant) =>
    practicalSpecs(product, variant)
      .filter((row) => dimensions(row.label))
      .slice(0, 1)
      .map((row) => ({ sku: variant.label, value: row.value })),
  )[0];
  const size = facts.find((row) => dimensions(row.label));
  const installation = facts.find((row) => row.label === "Metode pemasangan");
  const stock = facts.find((row) => row.label === "Stok");

  return (
    <article
      className="product-card"
      data-function={product.functionType}
      data-functions={(product.functionTypes ?? [product.functionType]).join(
        ",",
      )}
      data-shape={product.shape}
      data-material={product.materialSlug}
    >
      <Link
        className="product-card-visual"
        href={detail}
        aria-label={`${t("Lihat detail")} ${t(product.name)}`}
      >
        <ProductImage
          image={product.image}
          focusGuiding={product.imageKind === "supplied"}
        />
        {product.imageKind === "generated" && (
          <span className="ai-image-label">{t("Ilustrasi produk")}</span>
        )}
      </Link>
      <div className="product-card-body">
        <h3>
          <Link href={detail}>{t(product.name)}</Link>
        </h3>
        <dl className="card-facts">
          <div>
            <dt>{t("Pola")}</dt>
            <dd>
              {t(
                product.functionTypes?.length === 2
                  ? "Garis dan titik"
                  : product.functionType === "guiding"
                    ? "Garis"
                    : "Titik",
              )}
            </dd>
          </div>
          {product.grades?.length ? (
            <div>
              <dt>{t("Grade")}</dt>
              <dd>{product.grades.join(" / ")}</dd>
            </div>
          ) : null}
          <div>
            <dt>{t("Dimensi")}</dt>
            <dd>
              {size
                ? t(size.value)
                : sample
                  ? `${sample.value} (${sample.sku})`
                  : t("Konfirmasi")}
            </dd>
          </div>
          <div>
            <dt>{t("Pemasangan")}</dt>
            <dd>
              {installation
                ? t(installation.value)
                : t(product.variants?.length ? "Sesuai SKU" : "Konfirmasi")}
            </dd>
          </div>
          <div>
            <dt>{t("Stok")}</dt>
            <dd>{t(stock?.value ?? "Cek ketersediaan")}</dd>
          </div>
        </dl>
        <Link
          className="text-link"
          href={href(rfqUrl({ product: product.slug, sku: product.sku }))}
        >
          {t("Minta harga")} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
