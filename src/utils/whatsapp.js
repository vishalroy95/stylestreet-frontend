import { BRAND_NAME, SHOP_WHATSAPP_NUMBER } from "../constants/site";

export function createWhatsAppOrderMessage(
  product,
  selectedSize,
  selectedColor,
  quantity = 1,
  productUrl = "",
) {
  const lines = [
    `Hello ${BRAND_NAME}! I would like to order:`,
    "",
    `Product: ${product.name}`,
    `Price: ₹${product.price.toLocaleString("en-IN")}`,
  ];

  if (selectedSize) lines.push(`Size: ${selectedSize}`);
  if (selectedColor) lines.push(`Color: ${selectedColor}`);
  lines.push(`Quantity: ${quantity}`);
  if (productUrl) lines.push(`Product link: ${productUrl}`);
  lines.push(
    "",
    "Please confirm availability and delivery details. Thank you!",
  );
  return lines.join("\n");
}

export function createWhatsAppUrl(message = "") {
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${SHOP_WHATSAPP_NUMBER}${query}`;
}

export function openWhatsApp(message) {
  window.open(createWhatsAppUrl(message), "_blank", "noopener,noreferrer");
}
