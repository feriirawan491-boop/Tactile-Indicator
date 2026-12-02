import { getI18n } from "@/i18n/server";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { RfqForm } from "@/components/contact/RfqForm";
import { company, whatsappConfig } from "@/config/company";
import { approvedEmail } from "@/lib/contact";
import { getCatalog } from "@/data/catalog";
import { pageMetadata } from "@/lib/seo";
import type { SearchQuery } from "@/types/product";

export async function generateMetadata() {
  return pageMetadata(
    "Kontak dan permintaan penawaran",
    "Siapkan permintaan harga, sampel, atau datasheet tactile indicator untuk proyek Anda.",
    "/kontak",
  );
}

export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<SearchQuery>;
}) {
  const { t } = await getI18n();
  const query = await searchParams;
  const product = getCatalog().products.find(
    (item) => item.slug === query.produk,
  );
  const sku =
    product?.variants?.find((variant) => variant.label === query.sku)?.label ??
    product?.sku ??
    "";
  return (
    <div className="container">
      <Breadcrumbs label="Kontak" />
      <section className="contact-hero contact-direct">
        <div>
          <h1>{t("Kontak dan penawaran")}</h1>
          <p>
            {t(
              "Minta harga, sampel, atau datasheet tactile indicator untuk proyek Anda.",
            )}
          </p>
        </div>
        <ContactDetails />
      </section>
      <RfqForm
        key={`${product?.slug ?? ""}:${sku}:${query.jenis === "teknis"}`}
        initialProduct={product ? t(product.name) : ""}
        initialSku={sku}
        technical={query.jenis === "teknis"}
        email={approvedEmail(company.email, company.approved)}
        whatsappNumber={whatsappConfig.number}
        whatsappApproved={whatsappConfig.approved}
      />
    </div>
  );
}
