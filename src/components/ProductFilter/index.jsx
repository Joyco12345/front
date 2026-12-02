import styles from "./ProductFilter.module.css";

export const initialFilters = { min: "", max: "", sale: false, sort: "default" };

export default function ProductFilter({ filters, onChange, onlySale }) {
  function change(name, value) {
    onChange({ ...filters, [name]: value });
  }

  return (
    <div className={styles.filters}>
      <div className={styles.group}>
        <span>Price</span>
        <input aria-label="Price from" type="number" placeholder="from" min="0" step="any" value={filters.min} onChange={(event) => change("min", event.target.value)} />
        <input aria-label="Price to" type="number" placeholder="to" min="0" step="any" value={filters.max} onChange={(event) => change("max", event.target.value)} />
      </div>
      {!onlySale && (
        <label className={styles.group}>
          Discounted items
          <input className={styles.checkbox} type="checkbox" checked={filters.sale} onChange={(event) => change("sale", event.target.checked)} />
        </label>
      )}
      <label className={styles.group}>
        Sorted
        <select value={filters.sort} onChange={(event) => change("sort", event.target.value)}>
          <option value="default">by default</option>
          <option value="newest">newest</option>
          <option value="expensive">price: high to low</option>
          <option value="cheap">price: low to high</option>
        </select>
      </label>
    </div>
  );
}
