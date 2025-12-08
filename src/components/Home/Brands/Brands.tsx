import Link from "next/link";
import styles from "./Brands.module.css";

export const Brands = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <Link href="/products?addidas=true">
          <div>
            <h3>Addidas</h3>
            <small>From ₵200.00</small>
          </div>
        </Link>
        <Link href="/products?nike=true">
          <div>
            <h3>Nike</h3>
            <small>From ₵200.00</small>
          </div>
        </Link>
        <Link href="/products?puma=true">
          <div>
            <h3>Puma</h3>
            <small>From ₵200.00</small>
          </div>
        </Link>
      </div>
    </section>
  );
};
