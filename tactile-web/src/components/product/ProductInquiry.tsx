"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { WhatsAppCTA } from "@/components/conversion/WhatsAppCTA";
import { composeProductMessage, selectedVariant } from "@/lib/product-inquiry";
import { rfqUrl } from "@/lib/rfq";
import type { ProductCardView } from "@/types/product";

type Spec = { label: string; value: string };

export function ProductInquiry({
  product,
  url,
  initialVariantId,
  specs,
  specsByVariant,
}: {
  product: Pick<
    ProductCardView,
    | "slug"
    | "name"
    | "sku"
    | "image"
    | "imageKind"
    | "variants"
    | "shortDescription"
  >;
  url: string;
  initialVariantId?: string;
  specs: Spec[];
  specsByVariant: Record<string, Spec[]>;
}) {
  const { t, href } = useI18n();
  const variants = product.variants ?? [];
  const [variantId, setVariantId] = useState(
    selectedVariant(variants, initialVariantId)?.id ?? variants[0]?.id ?? "",
  );
  const [failed, setFailed] = useState<string[]>([]);
  const [showWarning, setShowWarning] = useState(false);
  const variant = selectedVariant(variants, variantId);
  const image = variant ? variant.image : product.image;
  const hasPatternPair =
    product.imageKind === "supplied" &&
    Boolean(image && !failed.includes(image.src));
  const isIllustration = variant
    ? variant.image?.generated
    : product.imageKind === "generated";
  const sku = variant?.label ?? product.sku;
  const variantUrl = variant
    ? `${url}?model=${encodeURIComponent(variant.id)}`
    : url;
  const message = composeProductMessage({
    name: t(product.name),
    url: variantUrl,
    variantLabel: sku,
  }).replace("konsultasi produk", "meminta penawaran produk");

  return (
    <section className="product-detail purchasing-detail">
      <div className="product-summary">
        <h1>{t(product.name)}</h1>
        <p className="detail-description">{t(product.shortDescription)}</p>
        {variants.length > 1 ? (
          <label className="variant-selector">
            {t("Pilih SKU")}
            <select
              value={variantId}
              onChange={(event) => setVariantId(event.target.value)}
            >
              {variants.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
        ) : (
          sku && (
            <p className="sku-label">
              {t("SKU")} {sku}
            </p>
          )
        )}
        <div className="detail-actions">
          <Link
            className="button"
            href={href(rfqUrl({ product: product.slug, sku }))}
          >
            {t("Minta penawaran")}
          </Link>
          <Link
            className="button outline"
            href={href(rfqUrl({ product: product.slug, sku, technical: true }))}
          >
            {t("Minta sampel atau datasheet")}
          </Link>
          <WhatsAppCTA
            label="Tanya harga via WhatsApp"
            outline
            message={message}
          />
        </div>
      </div>
      <div className="product-gallery">
        <div
          className={
            hasPatternPair
              ? `gallery-main ${showWarning ? "focus-warning" : "focus-guiding"}`
              : "gallery-main"
          }
        >
          {image && !failed.includes(image.src) ? (
            <Image
              key={image.src}
              src={image.src}
              alt={t(
                hasPatternPair && showWarning
                  ? "Ubin dengan pola titik timbul"
                  : image.alt,
              )}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 767px) 100vw, 50vw"
              onError={() => setFailed((sources) => [...sources, image.src])}
            />
          ) : (
            <p className="gallery-fallback">{t("Foto SKU belum tersedia.")}</p>
          )}
        </div>
        {hasPatternPair && (
          <>
            <div
              className="pattern-photo-options"
              role="group"
              aria-label={t("Pilih foto pola")}
            >
              <button
                type="button"
                aria-pressed={!showWarning}
                onClick={() => setShowWarning(false)}
              >
                {t("Pola garis (Guiding)")}
              </button>
              <button
                type="button"
                aria-pressed={showWarning}
                onClick={() => setShowWarning(true)}
              >
                {t("Pola titik (Warning)")}
              </button>
            </div>
            {showWarning && (
              <p className="product-image-caption">
                {t(
                  "Foto referensi pola titik. Konfirmasikan SKU dan ketersediaannya saat meminta penawaran.",
                )}
              </p>
            )}
          </>
        )}
        {product.imageKind === "official" && image && !isIllustration && (
          <p className="product-image-caption">
            {t(
              "Foto model untuk referensi visual. Konfirmasikan spesifikasi sebelum memesan.",
            )}
          </p>
        )}
        {isIllustration && (
          <p className="product-image-caption">
            {t(
              "Ilustrasi produk. Konfirmasikan bentuk dan ukuran sebelum memesan.",
            )}
          </p>
        )}
        {variants.length > 1 && (
          <div
            className="gallery-thumbnails"
            aria-label={t("Pilih foto produk")}
          >
            {variants.map((item) => {
              const photo = item.image;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={variantId === item.id}
                  onClick={() => setVariantId(item.id)}
                >
                  {photo && !failed.includes(photo.src) && (
                    <Image
                      src={photo.src}
                      alt=""
                      width={72}
                      height={50}
                      onError={() =>
                        setFailed((sources) => [...sources, photo.src])
                      }
                    />
                  )}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
      <section className="variant-specs" aria-live="polite">
        <h2>
          {t("Spesifikasi")}
          {sku ? ` ${sku}` : ""}
        </h2>
        <table className="spec-table">
          <tbody>
            {(specsByVariant[variantId] ?? specs).map((row) => (
              <tr key={`${row.label}-${row.value}`}>
                <th scope="row">{t(row.label)}</th>
                <td>{t(row.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </section>
  );
}
