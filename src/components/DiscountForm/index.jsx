import { useState } from "react";
import { useForm } from "react-hook-form";
import { request } from "../../api/shop";
import discountImage from "../../assets/images/discount.png";
import ActionButton from "../ActionButton";
import ContactFields from "../ContactFields";
import styles from "./DiscountForm.module.css";

export default function DiscountForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  async function submit(data) {
    setError("");
    try {
      await request("/sale/send", {
        name: data.name.trim(),
        phone: data.phone.trim(),
        email: data.email.trim(),
      });
      setSubmitted(true);
      reset();
    } catch {
      setError("Could not send your request. Please try again.");
    }
  }

  return (
    <section className={styles.banner}>
      <h2 className="page-title">5% off on the first order</h2>
      <div className={styles.content}>
        <img src={discountImage} alt="" />
        <form className={styles.form} onSubmit={handleSubmit(submit)} noValidate>
          <ContactFields register={register} errors={errors} light />
          <ActionButton type="submit" variant="white" className={submitted ? styles.submitted : ""} disabled={isSubmitting || submitted}>
            {submitted ? "Request Submitted" : isSubmitting ? "Sending..." : "Get a discount"}
          </ActionButton>
          {error && <p className={styles.error} role="alert">{error}</p>}
        </form>
      </div>
    </section>
  );
}
