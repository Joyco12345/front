import { useDispatch, useSelector } from "react-redux";
import { loadCatalog } from "../../store/catalogSlice";
import ActionButton from "../ActionButton";
import styles from "./CatalogStatus.module.css";

export default function CatalogStatus({ children }) {
  const status = useSelector((state) => state.catalog.status);
  const dispatch = useDispatch();

  if (status === "error") {
    return (
      <div className={styles.status} role="status">
        <p>Could not load the catalog. Check that the shop server is running.</p>
        <ActionButton onClick={() => dispatch(loadCatalog())}>Try again</ActionButton>
      </div>
    );
  }

  if (status !== "ready") {
    return <p className={styles.status} role="status">Loading...</p>;
  }

  return children;
}
