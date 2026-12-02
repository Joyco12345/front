import { Link } from "react-router-dom";
import { imageUrl } from "../../api/shop";
import styles from "./CategoryList.module.css";

export default function CategoryList({ categories, featured = false }) {
  return (
    <ul className={`${styles.list} ${featured ? styles.featured : ""}`}>
      {categories.map((category) => (
        <li key={category.id}>
          <Link className={styles.card} to={`/categories/${category.id}`}>
            <img src={imageUrl(category.image)} alt="" />
            <span>{category.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
