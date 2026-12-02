import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { imageUrl } from "../../api/shop";
import { addItem } from "../../store/cartSlice";
import { salePercent } from "../../utils/products";
import ActionButton from "../ActionButton";
import ProductPrice from "../ProductPrice";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);
  const url = `/products/${product.id}`;

  function addToCart() {
    dispatch(addItem({ id: product.id }));
    setAdded(true);
  }

  return (
    <article className={styles.card} onMouseLeave={() => setAdded(false)}>
      <div className={styles.picture}>
        <Link to={url} aria-label={product.title}>
          <img src={imageUrl(product.image)} alt="" loading="lazy" />
        </Link>
        {product.discont_price != null && <span className={styles.badge}>-{salePercent(product)}%</span>}
        <ActionButton
          className={styles.add}
          variant={added ? "added" : "green"}
          onClick={addToCart}
          aria-label={`Add ${product.title} to cart`}
        >
          {added ? "Added" : "Add to cart"}
        </ActionButton>
      </div>
      <div className={styles.details}>
        <h3><Link to={url} title={product.title}>{product.title}</Link></h3>
        <ProductPrice product={product} />
      </div>
    </article>
  );
}
