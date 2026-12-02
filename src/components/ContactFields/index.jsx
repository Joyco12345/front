import styles from "./ContactFields.module.css";

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", validate: (value) => Boolean(value.trim()) || "Enter your name." },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", validate: (value) => /^[\d\s()+-]+$/.test(value) && value.replace(/\D/g, "").length >= 7 || "Enter a valid phone number." },
  { name: "email", label: "Email", type: "email", autoComplete: "email", validate: (value) => /^\S+@\S+\.\S+$/.test(value.trim()) || "Enter a valid email address." },
];

export default function ContactFields({ register, errors, light = false }) {
  return (
    <div className={`${styles.fields} ${light ? styles.light : ""}`}>
      {fields.map(({ name, label, type, autoComplete, validate }) => (
        <label className={styles.field} key={name}>
          <input
            {...register(name, { validate })}
            aria-label={label}
            aria-invalid={Boolean(errors[name])}
            aria-describedby={errors[name] ? `${name}-error` : undefined}
            type={type}
            placeholder={label}
            autoComplete={autoComplete}
          />
          {errors[name] && <span id={`${name}-error`} role="alert">{errors[name].message}</span>}
        </label>
      ))}
    </div>
  );
}
