import { Link } from "react-router-dom";
import styles from "./ActionButton.module.css";

export default function ActionButton({ to, variant = "green", className = "", children, ...props }) {
  const classes = `${styles.button} ${styles[variant]} ${className}`;

  if (to) {
    return <Link className={classes} to={to} {...props}>{children}</Link>;
  }

  return <button type="button" className={classes} {...props}>{children}</button>;
}
