import styles from "./QuantityPicker.module.css";

export default function QuantityPicker({ quantity, onChange, disabled = false }) {
  return (
    <div className={styles.picker} role="group" aria-label="Quantity">
      <button type="button" aria-label="Decrease quantity" disabled={disabled || quantity <= 1} onClick={() => onChange(quantity - 1)}>-</button>
      <output aria-label="Current quantity">{quantity}</output>
      <button type="button" aria-label="Increase quantity" disabled={disabled} onClick={() => onChange(quantity + 1)}>+</button>
    </div>
  );
}
