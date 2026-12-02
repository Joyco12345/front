import ProductCard from "../ProductCard";
import styles from "./ProductList.module.css";

export default function ProductList({ products }) {
  if (!products.length) {
    return <p className={styles.empty} role="status">No products found.</p>;
  }

  return (
    <ul className={styles.list}>
      {products.map((product) => (
        <li key={product.id}><ProductCard product={product} /></li>
      ))}
    </ul>
  );
}
