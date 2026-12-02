import { priceText, productPrice, salePercent } from "../../utils/products";
import styles from "./ProductPrice.module.css";

export default function ProductPrice({ product, large = false, quantity = 1 }) {
  const onSale = product.discont_price != null;

  return (
    <div className={`${styles.row} ${large ? styles.large : ""}`}>
      <strong>{priceText(productPrice(product) * quantity)}</strong>
      {onSale && <del>{priceText(product.price * quantity)}</del>}
      {onSale && large && <span className={styles.badge}>-{salePercent(product)}%</span>}
    </div>
  );
}
