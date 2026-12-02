import Link from "next/link";
import { getI18n } from "@/i18n/server";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { applications } from "@/data/applications";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return pageMetadata(
    "Contoh aplikasi tactile indicator",
    "Pertimbangan penempatan dan pilihan produk untuk stasiun, bandara, perkantoran, rumah sakit, dan trotoar.",
    "/proyek",
  );
}

export default async function Projects() {
  const { t, href } = await getI18n();
  return (
    <div className="container">
      <Breadcrumbs label="Proyek" />
      <header className="catalog-hero catalog-heading">
        <h1>{t("Contoh aplikasi tactile indicator")}</h1>
        <p>
          {t(
            "Skenario perencanaan jalur dan pilihan produk berdasarkan jenis area.",
          )}
        </p>
      </header>
      <div className="application-list">
        {applications.map(({ slug, title, location }) => (
          <article key={slug}>
            <h2>
              <Link href={href(`/proyek/${slug}`)}>{t(title)} →</Link>
            </h2>
            <p>{t(location)}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
