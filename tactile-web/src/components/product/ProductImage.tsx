"use client";
import { useI18n } from "@/i18n/client";

import Image from "next/image";
import { useState } from "react";
import type { ProductCardView } from "@/types/product";
export function ProductImage({
  image,
  focusGuiding = false,
}: {
  image: ProductCardView["image"];
  focusGuiding?: boolean;
}) {
  const { t: tr } = useI18n();

  const [failed, setFailed] = useState(false);
  return (
    <div
      className={focusGuiding ? "product-media focus-guiding" : "product-media"}
    >
      {image && !failed ? (
        <>
          <Image
            src={image.src}
            alt={tr(image.alt)}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1100px) 50vw, 33vw"
            onError={() => setFailed(true)}
          />
        </>
      ) : (
        <span>
          {tr("FOTO PRODUK")}
          <br />
          {tr("BELUM TERSEDIA")}
        </span>
      )}
    </div>
  );
}
