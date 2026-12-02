import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { imageUrl } from "../../api/shop";
import { changeQuantity, removeItem } from "../../store/cartSlice";
import ProductPrice from "../ProductPrice";
import QuantityPicker from "../QuantityPicker";
import styles from "./CartItem.module.css";

export default function CartItem({ product, quantity, disabled }) {
  const dispatch = useDispatch();
  const url = `/products/${product.id}`;

  return (
    <li className={styles.item}>
      <Link to={url} className={styles.picture} aria-label={product.title}>
        <img src={imageUrl(product.image)} alt="" />
      </Link>
      <div className={styles.details}>
        <h2><Link to={url} title={product.title}>{product.title}</Link></h2>
        <button className={styles.remove} type="button" aria-label={`Remove ${product.title}`} disabled={disabled} onClick={() => dispatch(removeItem(product.id))}>×</button>
        <div className={styles.actions}>
          <QuantityPicker quantity={quantity} disabled={disabled} onChange={(value) => dispatch(changeQuantity({ id: product.id, quantity: value }))} />
          <ProductPrice product={product} quantity={quantity} />
        </div>
      </div>
    </li>
  );
}
