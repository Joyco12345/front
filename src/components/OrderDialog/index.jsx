import { useEffect, useRef } from "react";
import styles from "./OrderDialog.module.css";

export default function OrderDialog({ onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby="order-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <h2 id="order-title">Congratulations!</h2>
      <button type="button" aria-label="Close order confirmation" onClick={onClose}>×</button>
      <p>Your order has been successfully placed on the website.</p>
      <p>A manager will contact you shortly to confirm your order.</p>
    </dialog>
  );
}
