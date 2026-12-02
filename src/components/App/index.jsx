import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Route, Routes, useLocation } from "react-router-dom";
import CartPage from "../../pages/CartPage";
import CategoriesPage from "../../pages/CategoriesPage";
import HomePage from "../../pages/HomePage";
import NotFoundPage from "../../pages/NotFoundPage";
import ProductPage from "../../pages/ProductPage";
import ProductsPage from "../../pages/ProductsPage";
import { loadCatalog } from "../../store/catalogSlice";
import SiteFooter from "../SiteFooter";
import SiteHeader from "../SiteHeader";
import styles from "./App.module.css";

export default function App() {
  const dispatch = useDispatch();
  const { pathname } = useLocation();

  useEffect(() => {
    dispatch(loadCatalog());
  }, [dispatch]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={styles.app}>
      <SiteHeader />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/categories/:categoryId" element={<ProductsPage key={pathname} />} />
          <Route path="/products" element={<ProductsPage key={pathname} />} />
          <Route path="/products/:productId" element={<ProductPage key={pathname} />} />
          <Route path="/sales" element={<ProductsPage key={pathname} onlySale />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
    </div>
  );
}
