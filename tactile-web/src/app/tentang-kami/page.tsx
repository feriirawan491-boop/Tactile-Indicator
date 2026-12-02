import Link from "next/link";
import { getI18n } from "@/i18n/server";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { pageMetadata } from "@/lib/seo";
import { rfqUrl } from "@/lib/rfq";

export async function generateMetadata() {
  return pageMetadata(
    "Tentang kami",
    "Informasi kontak dan permintaan pengadaan tactile indicator untuk proyek.",
    "/tentang-kami",
  );
}

export default async function About() {
  const { t, href } = await getI18n();
  return (
    <div className="container">
      <Breadcrumbs label="Tentang Kami" />
      <section className="contact-hero contact-direct">
        <div>
          <h1>{t("Tentang Tactile Indicator")}</h1>
          <p>
            {t(
              "Kami membantu kontraktor, estimator, dan tim procurement menyiapkan kebutuhan tactile indicator untuk proyek.",
            )}
          </p>
        </div>
        <ContactDetails />
      </section>
      <section className="section b2b-resource">
        <div>
          <h2>{t("Spesifikasi dan sampel")}</h2>
          <p>
            {t(
              "Sertakan SKU dan kebutuhan spesifikasi untuk meminta sampel atau datasheet sebelum pengajuan material.",
            )}
          </p>
          <Link className="text-link" href={href(rfqUrl({ technical: true }))}>
            {t("Minta sampel atau datasheet")} →
          </Link>
        </div>
        <div>
          <h2>{t("Administrasi pengadaan")}</h2>
          <p>
            {t(
              "Cantumkan lokasi, volume, jadwal, dan dokumen vendor yang dibutuhkan agar bisa dikonfirmasi bersama penawaran.",
            )}
          </p>
          <Link className="text-link" href={href(rfqUrl())}>
            {t("Isi formulir penawaran")} →
          </Link>
        </div>
      </section>
    </div>
  );
}
