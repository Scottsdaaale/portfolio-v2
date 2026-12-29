import { AdminApp } from "./admin";
import styles from "./home.module.css";

export function Tools() {
  return (
    <section className={`${styles.wrap} ${styles.section}`}>
      <h2>The admin app behind the company</h2>
      <p className={styles.lede}>
        I built it to put sales, support, email, and billing in one place. These are six
        of its screens, with sample data. Click around.
      </p>
      <AdminApp />
    </section>
  );
}
