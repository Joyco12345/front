import map from "../../assets/images/map.png";
import instagram from "../../assets/icons/instagram.png";
import whatsapp from "../../assets/icons/whatsapp.png";
import styles from "./SiteFooter.module.css";

const address = "Dubininskaya Ulitsa, 96, Moscow, Russia, 115093";
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

export default function SiteFooter() {
  return (
    <footer className={`container ${styles.footer}`}>
      <h2 className="page-title">Contact</h2>
      <div className={styles.grid}>
        <div className={styles.card}>
          <h3>Phone</h3>
          <a href="tel:+74993506604">+7 (499) 350-66-04</a>
        </div>
        <div className={styles.card}>
          <h3>Socials</h3>
          <div className={styles.socials}>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><img src={instagram} alt="" /></a>
            <a href="https://wa.me/74993506604" target="_blank" rel="noreferrer" aria-label="WhatsApp"><img src={whatsapp} alt="" /></a>
          </div>
        </div>
        <div className={styles.card}>
          <h3>Address</h3>
          <a href={mapLink} target="_blank" rel="noreferrer">{address}</a>
        </div>
        <div className={styles.card}>
          <h3>Working Hours</h3>
          <p>24 hours a day</p>
        </div>
      </div>
      <a className={styles.map} href={mapLink} target="_blank" rel="noreferrer" aria-label="Open the shop address in Google Maps">
        <img src={map} alt="Map showing the shop location" loading="lazy" />
      </a>
    </footer>
  );
}
