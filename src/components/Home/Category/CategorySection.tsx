import Link from "next/link";
import styles from "./CategorySection.module.css";

export const CategorySection = () => {
  return (
    <section>
      <div className={styles.container}>
        <Link href="/products?sports=true">
          <div className={styles.imgDiv}>
            {/* <img src="/img/sport-shoes.jpg" alt="Sport shoes" /> */}
          </div>

          <div className={styles.overlay}>
            <div>
              <h3>Sports Shoes</h3>
            </div>
          </div>
        </Link>

        <Link href="/products?incoming=true">
          <div className={styles.imgDiv}>
            {/* <img src="/img/new-arrival.jpg" alt="New Arrival" /> */}
          </div>

          <div className={styles.overlay}>
            <div>
              <h3>New Arrival</h3>
            </div>
          </div>
        </Link>

        <Link href="products?new=true">
          <div className={styles.imgDiv}>
            {/* <img src="/img/new-sneakers.jpg" alt="New Sneakers" /> */}
          </div>

          <div className={styles.overlay}>
            <div>
              <h3>New Sneakers</h3>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
};
