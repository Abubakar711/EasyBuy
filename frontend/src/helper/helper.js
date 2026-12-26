export const baseUrl = (
  import.meta.env.VITE_BASE_URL || ""
).replace(/\/+$/, "");

export const getImageUrl = (image) => {
  if (!image) return "";
  if (/^https?:\/\//i.test(image)) return image;

  const normalizedPath = String(image).replace(/\\/g, "/").replace(/^\/+/, "");
  return `${baseUrl}/${normalizedPath}`;
};

export const formatPrice = (price) =>
  new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(Number(price) || 0);
