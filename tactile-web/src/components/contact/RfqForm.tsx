"use client";

import { useState, useSyncExternalStore } from "react";
import { useI18n } from "@/i18n/client";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const purposes = [
  ["harga", "Penawaran harga"],
  ["sampel", "Sampel fisik"],
  ["datasheet", "Datasheet"],
] as const;

const subscribe = () => () => {};
const browserReady = () => true;
const serverReady = () => false;

export function RfqForm({
  initialProduct,
  initialSku,
  technical,
  email,
  whatsappNumber,
  whatsappApproved,
}: {
  initialProduct: string;
  initialSku: string;
  technical: boolean;
  email: string | null;
  whatsappNumber: string;
  whatsappApproved: boolean;
}) {
  const { t } = useI18n();
  const ready = useSyncExternalStore(subscribe, browserReady, serverReady);
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(
    null,
  );
  const whatsapp =
    draft && getWhatsAppUrl(whatsappNumber, whatsappApproved, draft.body);
  return (
    <section className="section rfq-section" id="rfq">
      <h2>{t("Formulir permintaan proyek")}</h2>
      <p>
        {t("Siapkan rincian kebutuhan, lalu pilih cara mengirim permintaan.")}
      </p>
      <noscript>
        <p>
          {t("Gunakan kontak penjualan di atas untuk mengirim permintaan.")}
        </p>
      </noscript>
      <form
        method="post"
        onChange={() => setDraft(null)}
        onSubmit={(event) => {
          event.preventDefault();
          const fields = new FormData(event.currentTarget);
          const purpose = purposes.find(
            ([value]) => value === fields.get("purpose"),
          );
          const subject = t(purpose?.[1] ?? "Penawaran harga");
          const lines = [
            ["Nama", "name"],
            ["Perusahaan", "company"],
            ["Email kerja", "email"],
            ["Produk", "product"],
            ["SKU", "sku"],
            ["Jumlah", "quantity"],
            ["Kota pengiriman", "city"],
            ["Rincian proyek", "notes"],
          ].flatMap(([label, key]) => {
            const value = String(fields.get(key) ?? "").trim();
            return value ? [`${t(label)}: ${value}`] : [];
          });
          setDraft({ subject, body: [subject, "", ...lines].join("\n") });
        }}
      >
        <fieldset className="rfq-form" disabled={!ready}>
          <label>
            {t("Jenis permintaan")}
            <select
              name="purpose"
              defaultValue={technical ? "datasheet" : "harga"}
            >
              {purposes.map(([value, label]) => (
                <option key={value} value={value}>
                  {t(label)}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("Nama")}{" "}
            <input name="name" autoComplete="name" maxLength={100} required />
          </label>
          <label>
            {t("Perusahaan")}{" "}
            <input
              name="company"
              autoComplete="organization"
              maxLength={100}
              required
            />
          </label>
          <label>
            {t("Email kerja")}{" "}
            <input
              name="email"
              type="email"
              autoComplete="email"
              maxLength={160}
              required
            />
          </label>
          <label>
            {t("Produk")}{" "}
            <input
              name="product"
              defaultValue={initialProduct}
              maxLength={160}
            />
          </label>
          <label>
            {t("SKU")}{" "}
            <input name="sku" defaultValue={initialSku} maxLength={80} />
          </label>
          <label>
            {t("Jumlah")}{" "}
            <input
              name="quantity"
              maxLength={80}
              placeholder={t("Contoh 150 keping")}
            />
          </label>
          <label>
            {t("Kota pengiriman")}{" "}
            <input name="city" autoComplete="address-level2" maxLength={100} />
          </label>
          <label className="rfq-wide">
            {t("Rincian proyek")}
            <textarea
              name="notes"
              rows={4}
              maxLength={700}
              placeholder={t(
                "Cantumkan ukuran, jadwal pengiriman, atau kebutuhan faktur pajak jika relevan.",
              )}
            />
          </label>
          <div className="rfq-wide">
            <button className="button" type="submit">
              {t("Siapkan permintaan")}
            </button>
          </div>
        </fieldset>
      </form>
      <div className="rfq-output" aria-live="polite">
        {draft && (
          <>
            <h3>{t("Permintaan siap dikirim")}</h3>
            <label>
              {t("Isi permintaan")}
              <textarea readOnly rows={8} value={draft.body} />
            </label>
            <div className="detail-actions">
              {email && (
                <a
                  className="button"
                  href={`mailto:${email}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body.replace(/\n/g, "\r\n"))}`}
                >
                  {t("Buka di email")}
                </a>
              )}
              {whatsapp && (
                <a
                  className="button outline"
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("Buka di WhatsApp")}
                </a>
              )}
              <a
                className="button outline"
                download="permintaan-tactile-indicator.txt"
                href={`data:text/plain;charset=utf-8,${encodeURIComponent(draft.body)}`}
              >
                {t("Unduh permintaan")}
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
