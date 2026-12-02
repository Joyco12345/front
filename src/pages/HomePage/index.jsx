import { useSelector } from "react-redux";
import ActionButton from "../../components/ActionButton";
import CatalogStatus from "../../components/CatalogStatus";
import CategoryList from "../../components/CategoryList";
import DiscountForm from "../../components/DiscountForm";
import ProductList from "../../components/ProductList";
import SectionHeading from "../../components/SectionHeading";
import styles from "./HomePage.module.css";

export default function HomePage() {
  const { categories, products, status } = useSelector((state) => state.catalog);
  const specials = products.filter((product) => product.discont_price != null).slice(0, 4);

  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <h1>Amazing Discounts<br />on Garden Products!</h1>
          <ActionButton className={styles.heroButton} to="/sales">Check out</ActionButton>
        </div>
      </section>
      <div className={`container ${styles.content}`}>
        <section className={styles.section}>
          <SectionHeading title="Categories" to="/categories" linkText="All categories" />
          <CatalogStatus>
            <CategoryList categories={categories.slice(0, 4)} featured />
          </CatalogStatus>
        </section>
        <DiscountForm />
        <section className={styles.section}>
          <SectionHeading title="Sale" to="/sales" linkText="All sales" />
          {status === "ready" && <ProductList products={specials} />}
        </section>
      </div>
    </>
  );
}
