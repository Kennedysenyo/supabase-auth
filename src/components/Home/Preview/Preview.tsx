import Link from "next/link";
import styles from "./Preview.module.css";

export const Preview = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div>
          <div>
            <img src="/img/preview-img1.jpg" alt="Woman tying sneaker" />
          </div>

          <div>
            <div>
              <img src="/img/preview-img2.jpg" alt="Woman wearing sneaker" />
            </div>
            <div>
              <h2>Sports Shoes</h2>
              <p>Up To 30% Off All Shoes & Products</p>
              <Link href="/products">Explore More</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
