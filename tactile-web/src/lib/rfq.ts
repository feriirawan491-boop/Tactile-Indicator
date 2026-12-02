export function rfqUrl({
  product,
  sku,
  technical,
}: { product?: string; sku?: string; technical?: boolean } = {}) {
  const params = new URLSearchParams();
  if (technical) params.set("jenis", "teknis");
  if (product) params.set("produk", product);
  if (sku) params.set("sku", sku);
  return `/kontak${params.size ? "?" + params.toString() : ""}#rfq`;
}
