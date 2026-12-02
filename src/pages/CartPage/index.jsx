import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { request } from "../../api/shop";
import ActionButton from "../../components/ActionButton";
import CartItem from "../../components/CartItem";
import CatalogStatus from "../../components/CatalogStatus";
import ContactFields from "../../components/ContactFields";
import OrderDialog from "../../components/OrderDialog";
import SectionHeading from "../../components/SectionHeading";
import { removeOrderedItems } from "../../store/cartSlice";
import { productPrice } from "../../utils/products";
import styles from "./CartPage.module.css";

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const products = useSelector((state) => state.catalog.products);
  const [submittedItems, setSubmittedItems] = useState(null);
  const [error, setError] = useState("");
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  const cart = items.map((item) => ({ ...item, product: products.find((product) => product.id === item.id) })).filter((item) => item.product);
  const visibleCart = submittedItems ?? cart;
  const count = visibleCart.reduce((total, item) => total + item.quantity, 0);
  const total = visibleCart.reduce((sum, item) => sum + productPrice(item.product) * item.quantity, 0);

  async function submit(data) {
    if (!cart.length) return;
    setError("");
    const orderedItems = cart.map(({ id, quantity }) => ({ id, quantity }));

    try {
      await request("/order/send", {
        name: data.name.trim(),
        phone: data.phone.trim(),
        email: data.email.trim(),
        items: JSON.stringify(orderedItems),
      });
      setSubmittedItems(cart);
      dispatch(removeOrderedItems(orderedItems));
      reset();
    } catch {
      setError("Could not place your order. Please try again.");
    }
  }

  const emptyCart = (
    <div className={styles.empty}>
      <p>Looks like you have no items in your basket currently.</p>
      <ActionButton to="/products">Continue Shopping</ActionButton>
    </div>
  );

  return (
    <div className={`container ${styles.page}`}>
      <SectionHeading level={1} title="Shopping cart" to="/products" linkText="Back to the store" />
      {!items.length && !submittedItems ? emptyCart : (
        <CatalogStatus>
          {visibleCart.length ? (
            <div className={styles.checkout}>
              <ul className={styles.items}>
                {visibleCart.map(({ id, product, quantity }) => <CartItem key={id} product={product} quantity={quantity} disabled={isSubmitting || Boolean(submittedItems)} />)}
              </ul>
              <section className={styles.order}>
                <h2>Order details</h2>
                <p className={styles.count}>{count} {count === 1 ? "item" : "items"}</p>
                <p className={styles.total}><span>Total</span><strong>${total.toFixed(2).replace(".", ",")}</strong></p>
                <form onSubmit={handleSubmit(submit)} noValidate>
                  <ContactFields register={register} errors={errors} />
                  <ActionButton type="submit" variant={submittedItems ? "added" : "green"} disabled={isSubmitting || Boolean(submittedItems)}>
                    {submittedItems ? "The Order is Placed" : isSubmitting ? "Sending..." : "Order"}
                  </ActionButton>
                  {error && <p className={styles.error} role="alert">{error}</p>}
                </form>
              </section>
            </div>
          ) : emptyCart}
        </CatalogStatus>
      )}
      {submittedItems && <OrderDialog onClose={() => setSubmittedItems(null)} />}
    </div>
  );
}
