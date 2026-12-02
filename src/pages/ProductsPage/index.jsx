import { useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import BreadcrumbList from "../../components/BreadcrumbList";
import CatalogStatus from "../../components/CatalogStatus";
import ProductFilter, { initialFilters } from "../../components/ProductFilter";
import ProductList from "../../components/ProductList";
import { productPrice } from "../../utils/products";
import NotFoundPage from "../NotFoundPage";
import styles from "./ProductsPage.module.css";

export default function ProductsPage({ onlySale = false }) {
  const { categoryId } = useParams();
  const { categories, products, status } = useSelector((state) => state.catalog);
  const [filters, setFilters] = useState(initialFilters);
  const category = categories.find((item) => String(item.id) === categoryId);

  if (categoryId && status === "ready" && !category) {
    return <NotFoundPage />;
  }

  const title = category?.title ?? (onlySale ? "Discounted items" : "All products");
  const breadcrumbs = categoryId ? [{ text: "Categories", to: "/categories" }] : [];
  if (!categoryId || category) {
    breadcrumbs.push({ text: title });
  }

  const filtered = products.filter((product) => {
    const price = productPrice(product);
    return (!categoryId || product.categoryId === category?.id)
      && (!(onlySale || filters.sale) || product.discont_price != null)
      && (filters.min === "" || price >= Number(filters.min))
      && (filters.max === "" || price <= Number(filters.max));
  });

  if (filters.sort === "cheap") {
    filtered.sort((first, second) => productPrice(first) - productPrice(second));
  } else if (filters.sort === "expensive") {
    filtered.sort((first, second) => productPrice(second) - productPrice(first));
  } else if (filters.sort === "newest") {
    filtered.sort((first, second) => second.id - first.id);
  }

  return (
    <div className={`container ${styles.page}`}>
      <BreadcrumbList items={breadcrumbs} />
      {(!categoryId || category) && <h1 className="page-title">{title}</h1>}
      <CatalogStatus>
        <div className={styles.catalog}>
          <ProductFilter filters={filters} onChange={setFilters} onlySale={onlySale} />
          <ProductList products={filtered} />
        </div>
      </CatalogStatus>
    </div>
  );
}
