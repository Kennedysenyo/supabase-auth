import Link from "next/link";
import styles from "./Brands.module.css";

export const Brands = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <Link href="/products?brand=adidas">
          <div className={styles.imgDiv}>
            <img src="/img/adidas.jpg" alt="" />
          </div>
          <div className={styles.textDiv}>
            <h3>Adidas</h3>
            <small>From ₵200.00</small>
          </div>
        </Link>
        <Link href="/products?brand=nike">
          <div className={styles.imgDiv}>
            <img src="/img/nike2.jpeg" alt="" />
          </div>
          <div className={styles.textDiv}>
            <h3>Nike</h3>
            <small>From ₵200.00</small>
          </div>
        </Link>
        <Link href="/products?brand=puma">
          <div className={styles.imgDiv}>
            <img src="/img/puma.avif" alt="" />
          </div>
          <div className={styles.textDiv}>
            <h3>Puma</h3>
            <small>From ₵200.00</small>
          </div>
        </Link>
      </div>
    </section>
  );
};
