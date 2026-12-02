import { getI18n } from "@/i18n/server";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { privacyNotice } from "@/data/privacy";
import { pageMetadata } from "@/lib/seo";
export async function generateMetadata() {
  return pageMetadata(
    "Informasi privasi",
    "Informasi tentang penggunaan data pada katalog, formulir permintaan, dan layanan eksternal.",
    "/kebijakan-privasi",
    { draft: true },
  );
}
export default async function Privacy() {
  const { t: tr, href: localizeHref } = await getI18n();

  return (
    <div className="container">
      <Breadcrumbs label="Kebijakan privasi" />
      <article className="privacy-page">
        <header>
          <h1>{tr("Informasi privasi")}</h1>
        </header>
        {privacyNotice.map((s) => (
          <section key={s.id} id={s.id}>
            <h2>{tr(s.title)}</h2>
            {s.paragraphs.map((p) => (
              <p key={p}>{tr(p)}</p>
            ))}
          </section>
        ))}
        <Link className="text-link" href={localizeHref("/kontak")}>
          {tr("Lihat informasi kontak")} →
        </Link>
      </article>
    </div>
  );
}
