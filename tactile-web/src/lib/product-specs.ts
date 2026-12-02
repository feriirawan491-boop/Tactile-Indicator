import type { ProductCardView } from "@/types/product";

type Variant = NonNullable<ProductCardView["variants"]>[number];
type Spec = NonNullable<ProductCardView["specs"]>[number];

const dimensionModels = new Set([
  "model-01",
  "model-02",
  "model-03",
  "model-07",
  "model-20",
  "model-26",
  "model-29",
]);

export function practicalSpecs(
  product: ProductCardView,
  variant?: Variant,
): Spec[] {
  const rows: Spec[] = [];
  const specs = variant?.specs ?? product.specs ?? [];
  const isReference =
    product.dataKind === "reference" &&
    product.materialSlug === "stainless-steel";
  const size =
    !variant || !isReference || dimensionModels.has(variant.id)
      ? specs.find(
          ({ label, value }) =>
            /^(Ukuran|Diameter|Panjang|.+ · (Diameter|Panjang))$/.test(label) &&
            /\d/.test(value),
        )
      : undefined;
  const extra = specs.filter(({ label }) =>
    /^(Ketebalan|Berat bersih|Jumlah per m²|Metode pemasangan|Satuan jual|MOQ|Estimasi pengiriman|Stok)$/.test(
      label,
    ),
  );
  const grades = variant?.grades ?? product.grades;
  if (grades?.length) rows.push({ label: "Grade", value: grades.join(" / ") });
  if (size) {
    const value =
      variant?.id === "model-29"
        ? "35 × 35 × 20 mm"
        : size.value
            .replace(/, customized$/i, "")
            .replace(/(\d)mm/g, "$1 mm")
            .replace(/\btop\b/gi, "atas")
            .replace(/\bbase\b/gi, "dasar")
            .replace(/\(major\)/gi, "(luar)")
            .replace(/\(minor\)/gi, "(dalam)");
    rows.push({ label: size.label, value });
  }
  if (isReference && variant && dimensionModels.has(variant.id)) {
    for (const spec of specs) {
      if (spec === size) continue;
      if (
        /· (Diameter|Panjang|Pengikat)$/.test(spec.label) &&
        /\d|pin/i.test(spec.value)
      ) {
        if (product.shape === "studs" && spec.label.startsWith("Strip"))
          continue;
        const value = spec.value
          .replace(/pin[‑-]type/gi, "Pin tanam")
          .replace(/pin[‑-]free/gi, "tanpa pin")
          .replace(/3 pins/gi, "3 pin")
          .replace(/top/gi, "atas")
          .replace(/base/gi, "dasar")
          .replace(/\(major\)/gi, "(luar)")
          .replace(/\(minor\)/gi, "(dalam)")
          .replace(/adhesive/gi, "perekat")
          .replace(/\bor\b/gi, "atau")
          .replace(/(\d)mm/g, "$1 mm");
        if (!rows.some((r) => r.label === spec.label && r.value === value))
          rows.push({ label: spec.label, value });
      }
    }
    if (variant.id === "model-01")
      rows.push(...extra.filter((spec) => spec.label === "Berat bersih"));
  } else if (!variant || !isReference) {
    rows.push(...extra);
  }
  return rows;
}

export function productSpecTable(product: ProductCardView, variant?: Variant) {
  const known = practicalSpecs(product, variant);
  const requested = [
    "Dimensi",
    "Ketebalan",
    "Berat bersih",
    ...(product.shape === "tiles" ? ["Jumlah per m²"] : []),
    "Metode pemasangan",
    "Satuan jual",
    "MOQ",
    "Stok",
    "Estimasi pengiriman",
  ];
  return [
    { label: "Material", value: product.materialLabel },
    {
      label: "Pola",
      value:
        variant?.id === "model-01"
          ? "Titik"
          : ["model-25", "model-34"].includes(variant?.id ?? "")
            ? "Garis"
            : product.functionTypes?.length === 2
              ? "Garis dan titik"
              : product.functionType === "guiding"
                ? "Garis"
                : "Titik",
    },
    ...known,
    ...requested
      .filter(
        (label) =>
          !known.some(
            (row) =>
              row.label === label ||
              (label === "Dimensi" &&
                /Ukuran|Diameter|Panjang/.test(row.label)) ||
              (label === "Metode pemasangan" && /Pengikat/.test(row.label)),
          ),
      )
      .map((label) => ({ label, value: "Konfirmasi saat penawaran" })),
  ];
}
