import Link from "next/link";
import { notFound } from "next/navigation";
import { getI18n } from "@/i18n/server";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProductGrid } from "@/components/product/ProductGrid";
import { applications } from "@/data/applications";
import { getCatalog } from "@/data/catalog";
import { pageMetadata } from "@/lib/seo";
import { rfqUrl } from "@/lib/rfq";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return applications.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const application = applications.find((entry) => entry.slug === slug);
  return application
    ? pageMetadata(application.title, application.location, `/proyek/${slug}`)
    : {};
}

export default async function ProjectApplication({ params }: Props) {
  const { slug } = await params;
  const application = applications.find((entry) => entry.slug === slug);
  if (!application) notFound();
  const { t, href } = await getI18n();
  const products = getCatalog().products.filter((item) =>
    application.products.includes(item.slug),
  );
  return (
    <div className="container">
      <Breadcrumbs
        label={application.title}
        parents={[{ label: "Proyek", href: "/proyek" }]}
      />
      <header className="catalog-hero catalog-heading">
        <h1>{t(application.title)}</h1>
        <p>{t(application.location)}</p>
      </header>
      <section className="application-notes">
        <h2>{t("Pertimbangan perencanaan")}</h2>
        <p>{t(application.considerations)}</p>
        <Link className="text-link" href={href(rfqUrl())}>
          {t("Minta penawaran proyek")} →
        </Link>
      </section>
      {products.length > 0 && (
        <section className="section">
          <h2>{t("Pilihan produk untuk ditinjau")}</h2>
          <ProductGrid products={products} />
        </section>
      )}
    </div>
  );
}
