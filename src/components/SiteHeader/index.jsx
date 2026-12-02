import { useSelector } from "react-redux";
import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/icons/logo.png";
import bag from "../../assets/icons/bag.svg";
import styles from "./SiteHeader.module.css";

const links = [
  { to: "/", text: "Main Page" },
  { to: "/categories", text: "Categories" },
  { to: "/products", text: "All products" },
  { to: "/sales", text: "All sales" },
];

export default function SiteHeader() {
  const count = useSelector((state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0));

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link className={styles.logo} to="/" aria-label="Garden Shop home"><img src={logo} alt="" /></Link>
        <nav className={styles.navigation} aria-label="Main navigation">
          {links.map(({ to, text }) => <NavLink key={to} to={to} end={to === "/"}>{text}</NavLink>)}
        </nav>
        <Link className={styles.cart} to="/cart" aria-label={`Shopping cart, ${count} items`}>
          <img src={bag} alt="" />
          {count > 0 && <span>{count}</span>}
        </Link>
      </div>
    </header>
  );
}
