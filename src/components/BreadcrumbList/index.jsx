import { Link } from "react-router-dom";
import styles from "./BreadcrumbList.module.css";

export default function BreadcrumbList({ items }) {
  return (
    <nav aria-label="Breadcrumb" className={styles.list}>
      <Link to="/">Main page</Link>
      {items.map(({ text, to }) => (
        <span className={styles.item} key={text}>
          {to ? <Link to={to}>{text}</Link> : <span aria-current="page">{text}</span>}
        </span>
      ))}
    </nav>
  );
}
