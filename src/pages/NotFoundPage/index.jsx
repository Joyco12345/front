import ActionButton from "../../components/ActionButton";
import notFoundImage from "../../assets/images/not-found.png";
import styles from "./NotFoundPage.module.css";

export default function NotFoundPage() {
  return (
    <div className={`container ${styles.page}`}>
      <img src={notFoundImage} alt="404" />
      <h1 className="page-title">Page Not Found</h1>
      <p>We're sorry, the page you requested could not be found.<br />Please go back to the homepage.</p>
      <ActionButton to="/">Go Home</ActionButton>
    </div>
  );
}
