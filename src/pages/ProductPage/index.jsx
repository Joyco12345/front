import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { imageUrl } from "../../api/shop";
import ActionButton from "../../components/ActionButton";
import BreadcrumbList from "../../components/BreadcrumbList";
import CatalogStatus from "../../components/CatalogStatus";
import ProductPrice from "../../components/ProductPrice";
import QuantityPicker from "../../components/QuantityPicker";
import { addItem } from "../../store/cartSlice";
import NotFoundPage from "../NotFoundPage";
import styles from "./ProductPage.module.css";

export default function ProductPage() {
  const { productId } = useParams();
  const { categories, products, status } = useSelector((state) => state.catalog);
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const product = products.find((item) => String(item.id) === productId);
  const category = categories.find((item) => item.id === product?.categoryId);

  if (!product && status === "ready") {
    return <NotFoundPage />;
  }

  const breadcrumbs = [{ text: "Categories", to: "/categories" }];
  if (category) {
    breadcrumbs.push({ text: category.title, to: `/categories/${category.id}` });
  }
  if (product) {
    breadcrumbs.push({ text: product.title });
  }

  function addToCart() {
    dispatch(addItem({ id: product.id, quantity }));
    setAdded(true);
  }

  function changeQuantity(value) {
    setQuantity(value);
    setAdded(false);
  }

  return (
    <div className={`container ${styles.page}`}>
      <BreadcrumbList items={breadcrumbs} />
      <CatalogStatus>
        {product && (
          <div className={styles.product}>
            <img className={styles.picture} src={imageUrl(product.image)} alt={product.title} />
            <div className={styles.details}>
              <h1>{product.title}</h1>
              <ProductPrice product={product} large />
              <div className={styles.actions}>
                <QuantityPicker quantity={quantity} onChange={changeQuantity} />
                <ActionButton variant={added ? "added" : "green"} onClick={addToCart}>{added ? "Added" : "Add to cart"}</ActionButton>
              </div>
              <div className={styles.description}>
                <h2>Description</h2>
                <p id="product-description" className={!expanded && product.description?.length > 430 ? styles.collapsed : ""}>{product.description}</p>
                {product.description?.length > 430 && (
                  <button type="button" aria-controls="product-description" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? "Show less" : "Read more"}</button>
                )}
              </div>
            </div>
          </div>
        )}
      </CatalogStatus>
    </div>
  );
}
