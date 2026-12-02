import { Link } from "react-router-dom";
import styles from "./SectionHeading.module.css";

export default function SectionHeading({ title, to, linkText, level = 2 }) {
  const Heading = level === 1 ? "h1" : "h2";

  return (
    <div className={styles.row}>
      <Heading className="page-title">{title}</Heading>
      {to && (
        <>
          <span className={styles.line} />
          <Link className={styles.link} to={to}>{linkText}</Link>
        </>
      )}
    </div>
  );
}
