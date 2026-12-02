import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getI18n } from "@/i18n/server";
import { featuredProductSlugs } from "@/data/home";
import { getCatalog } from "@/data/catalog";
import { ProductGrid } from "@/components/product/ProductGrid";
import { pageMetadata } from "@/lib/seo";
import { rfqUrl } from "@/lib/rfq";

export async function generateMetadata() {
  return pageMetadata(
    "Tactile indicator untuk proyek",
    "Katalog pelat, stud, dan strip stainless steel serta guiding block beton dan material lain. Minta penawaran, sampel, atau datasheet.",
  );
}

export default async function Home() {
  const { t, href } = await getI18n();
  const { products } = getCatalog();
  const featured = featuredProductSlugs.flatMap((slug) =>
    products.filter((product) => product.slug === slug),
  );

  return (
    <>
      <section className="b2b-hero">
        <div className="container b2b-hero-inner">
          <div className="b2b-hero-copy">
            <h1>{t("Tactile indicator untuk proyek")}</h1>
            <p>
              {t(
                "Pelat, stud, dan strip stainless steel serta guiding block beton, granit, keramik, PVC, dan karet.",
              )}
            </p>
            <div className="hero-actions">
              <Link className="button" href={href("/produk")}>
                {t("Lihat katalog")} <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link className="button outline" href={href(rfqUrl())}>
                {t("Minta penawaran")}
              </Link>
            </div>
          </div>
          <div className="b2b-hero-image">
            <Image
              src="/images/hero/tactile-crossing-motion-v1.webp"
              alt={t(
                "Pejalan kaki melangkah di atas jalur pemandu berpola garis dan titik",
              )}
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>
      {featured.length > 0 && (
        <section className="section container b2b-featured">
          <div className="b2b-section-heading">
            <h2>{t("Produk unggulan")}</h2>
            <Link className="text-link" href={href("/produk")}>
              {t("Lihat semua produk")}{" "}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <ProductGrid products={featured} />
        </section>
      )}
      <section className="section b2b-procurement">
        <div className="container b2b-procurement-inner">
          <h2>{t("Siapkan kebutuhan pengadaan")}</h2>
          <div>
            <p>
              {t(
                "Kirim spesifikasi, volume, lokasi, dan jadwal kirim. Sertakan kebutuhan sampel, datasheet, atau faktur pajak agar dapat dikonfirmasi dalam penawaran.",
              )}
            </p>
            <Link className="text-link" href={href(rfqUrl())}>
              {t("Isi formulir penawaran")}{" "}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <section className="section container b2b-resource">
        <div>
          <h2>{t("Aplikasi per sektor")}</h2>
          <p>
            {t(
              "Tinjau kebutuhan jalur di stasiun, bandara, perkantoran, rumah sakit, dan trotoar.",
            )}
          </p>
          <Link className="text-link" href={href("/proyek")}>
            {t("Lihat contoh aplikasi")}{" "}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div>
          <h2>{t("Panduan teknis")}</h2>
          <p>
            {t(
              "Baca panduan pola garis dan titik, acuan jalur pemandu, dan estimasi kebutuhan untuk RAB.",
            )}
          </p>
          <Link className="text-link" href={href("/panduan")}>
            {t("Baca panduan")} <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
