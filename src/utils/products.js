const formatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });

export function priceText(price) {
  return `$${formatter.format(price)}`;
}

export function salePercent(product) {
  return Math.round((1 - product.discont_price / product.price) * 100);
}

export function productPrice(product) {
  return product.discont_price ?? product.price;
}
