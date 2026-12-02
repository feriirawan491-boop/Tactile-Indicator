import { headers } from "next/headers";
import { getI18n } from "@/i18n/server";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { company } from "@/config/company";
import { approvedEmail } from "@/lib/contact";
import { rfqUrl } from "@/lib/rfq";
import { navigation } from "@/config/navigation";
export async function SiteFooter() {
  const { t: tr, href: localizeHref } = await getI18n();

  const path = (await headers()).get("x-tactile-path") || "/";
  const email = approvedEmail(company.email, company.approved);
  return (
    <>
      {path !== "/kontak" && (
        <section className="closing">
          <div className="container closing-inner">
            <div>
              <h2>{tr("Minta penawaran proyek")}</h2>
              <p>{tr("Sertakan produk, jumlah, dan lokasi pengiriman.")}</p>
            </div>
            <Link className="button outline" href={localizeHref(rfqUrl())}>
              {tr("Isi formulir penawaran")}{" "}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <div>
              <Link href={localizeHref("/")} className="footer-brand">
                {tr("TACTILE INDICATOR")}
              </Link>
              <p>
                {tr("Informasi tactile indicator untuk")}
                <br />
                {tr("ruang yang lebih mudah dinavigasi.")}
              </p>
            </div>
            <div>
              <p className="footer-label">{tr("JELAJAHI")}</p>
              {navigation
                .filter((item) => item.href !== "/kontak")
                .map((n) => (
                  <Link href={localizeHref(n.href)} key={n.href}>
                    {tr(n.label)}
                  </Link>
                ))}
            </div>
            <div>
              <p className="footer-label">{tr("INFORMASI")}</p>
              <Link href={localizeHref("/faq")}>{tr("Pertanyaan umum")}</Link>
              <Link href={localizeHref("/kontak")}>
                {tr("Kontak")}
                <ArrowRight size={13} />
              </Link>
              <Link href={localizeHref("/kebijakan-privasi")}>
                {tr("Kebijakan privasi")}
              </Link>
              {email && (
                <a href={localizeHref(`mailto:${email}`)}>{tr(email)}</a>
              )}
              {company.approved && company.address && (
                <address className="footer-address">
                  {tr(company.address)}
                </address>
              )}
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()}
              {tr(" ")}
              {company.displayName}
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
