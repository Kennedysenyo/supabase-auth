import Link from "next/link";
import styles from "./CategorySection.module.css";

export const CategorySection = () => {
  return (
    <section>
      <div className={styles.container}>
        <Link href="/products?category=sports">
          <div className={styles.imgDiv}>
            {/* <img src="/img/sport-shoes.jpg" alt="Sport shoes" /> */}
          </div>

          <div className={styles.overlay}>
            <div>
              <p>Sports Shoes</p>
            </div>
          </div>
        </Link>

        <Link href="/products?category=incoming">
          <div className={styles.imgDiv}>
            {/* <img src="/img/new-arrival.jpg" alt="New Arrival" /> */}
          </div>

          <div className={styles.overlay}>
            <div>
              <p>New Arrival</p>
            </div>
          </div>
        </Link>

        <Link href="products?category=new">
          <div className={styles.imgDiv}>
            {/* <img src="/img/new-sneakers.jpg" alt="New Sneakers" /> */}
          </div>

          <div className={styles.overlay}>
            <div>
              <p>New Sneakers</p>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
};
