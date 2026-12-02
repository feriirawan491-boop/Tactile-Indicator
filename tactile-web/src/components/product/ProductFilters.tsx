"use client";

import { useRef, useTransition } from "react";
import { useRouter } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { useI18n } from "@/i18n/client";
import type { CatalogFilters, MaterialCategoryView } from "@/types/product";
import { catalogUrl, normalizeFilters } from "@/lib/catalog";

type Props = { filters: CatalogFilters; materials: MaterialCategoryView[] };

function FilterForm({
  filters,
  materials,
  close,
}: Props & { close?: () => void }) {
  const { t, href } = useI18n();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const stainless = !filters.material || filters.material === "stainless-steel";
  const fields: {
    key: Exclude<keyof CatalogFilters, "demo" | "q">;
    label: string;
    all: string;
    options: readonly (readonly string[])[];
  }[] = [
    {
      key: "material",
      label: "Material",
      all: "Semua material",
      options: materials.map(({ slug, name }) => [slug, name]),
    },
    {
      key: "fungsi",
      label: "Fungsi",
      all: "Semua fungsi",
      options: [
        ["guiding", "Pola garis (Guiding)"],
        ["warning", "Pola titik (Warning)"],
      ],
    },
    {
      key: "bentuk",
      label: "Bentuk produk",
      all: "Semua bentuk",
      options: [
        ["tiles", "Ubin / pelat"],
        ["studs", "Stud"],
        ["strips", "Strip"],
        ["studs-strips", "Stud & strip"],
      ],
    },
    ...(stainless
      ? [
          {
            key: "grade" as const,
            label: "Grade stainless steel",
            all: "Semua grade",
            options: ["304", "316", "316L"].map((grade) => [grade, grade]),
          },
          {
            key: "finishing" as const,
            label: "Finishing stainless steel",
            all: "Semua finishing",
            options: [
              ["black", "Hitam"],
              ["natural", "Natural"],
            ],
          },
        ]
      : []),
    {
      key: "urutan",
      label: "Urutkan",
      all: "Pilihan katalog",
      options: [
        ["az", "Nama A–Z"],
        ["za", "Nama Z–A"],
      ],
    },
  ];

  function apply(form: HTMLFormElement) {
    const query = Object.fromEntries(
      Array.from(new FormData(form), ([key, value]) => [key, String(value)]),
    );
    const next = normalizeFilters(
      query,
      materials.map((m) => m.slug),
    );
    startTransition(() =>
      router.push(href(catalogUrl(next)), { scroll: false }),
    );
  }

  return (
    <form
      action={href("/produk")}
      method="get"
      className="filter-form"
      aria-busy={pending}
      onSubmit={(event) => {
        event.preventDefault();
        apply(event.currentTarget);
        close?.();
      }}
    >
      {!filters.demo && <input type="hidden" name="demo" value="0" />}
      <label>
        {t("Cari produk")}
        <input
          key={filters.q}
          name="q"
          type="search"
          maxLength={100}
          defaultValue={filters.q}
          placeholder={t("Nama atau material…")}
        />
      </label>
      <button className="button outline catalog-search" type="submit">
        {t("Cari")}
      </button>
      {fields.map(({ key, label, all, options }) => (
        <label key={key}>
          {t(label)}
          <select
            key={filters[key]}
            name={key}
            defaultValue={filters[key] ?? ""}
            onChange={(event) => {
              if (event.currentTarget.form) apply(event.currentTarget.form);
            }}
          >
            <option value="">{t(all)}</option>
            {options.map(([value, name]) => (
              <option key={value} value={value}>
                {t(name)}
              </option>
            ))}
          </select>
        </label>
      ))}
      {close && (
        <button className="button" type="button" onClick={close}>
          {t("Lihat hasil")}
        </button>
      )}
      <span role="status" className="filter-status">
        {pending ? t("Memuat produk…") : ""}
      </span>
    </form>
  );
}

export function ProductFilters(props: Props) {
  const { t } = useI18n();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  function close() {
    dialog.current?.close();
    trigger.current?.focus();
  }
  return (
    <>
      <aside className="catalog-sidebar" aria-label={t("Filter katalog")}>
        <FilterForm {...props} />
      </aside>
      <button
        ref={trigger}
        className="button outline mobile-filter-trigger"
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <SlidersHorizontal size={17} aria-hidden="true" />
        {t("Cari & filter produk")}
      </button>
      <dialog
        ref={dialog}
        className="filter-dialog"
        aria-label={t("Filter katalog produk")}
        onCancel={close}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="drawer-top">
          <strong>{t("Filter produk")}</strong>
          <button type="button" onClick={close} aria-label={t("Tutup filter")}>
            <X aria-hidden="true" />
          </button>
        </div>
        <FilterForm {...props} close={close} />
      </dialog>
    </>
  );
}
