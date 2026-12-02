import { useSelector } from "react-redux";
import BreadcrumbList from "../../components/BreadcrumbList";
import CatalogStatus from "../../components/CatalogStatus";
import CategoryList from "../../components/CategoryList";
import styles from "./CategoriesPage.module.css";

export default function CategoriesPage() {
  const categories = useSelector((state) => state.catalog.categories);

  return (
    <div className={`container ${styles.page}`}>
      <BreadcrumbList items={[{ text: "Categories" }]} />
      <h1 className="page-title">Categories</h1>
      <CatalogStatus>
        <CategoryList categories={categories} />
      </CatalogStatus>
    </div>
  );
}
