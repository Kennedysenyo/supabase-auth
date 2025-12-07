import Link from "next/link";
import styles from "./Banner.module.css";

export const Banner = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div>
          <div className={styles.textDiv}>
            <div>
              <h2>
                Save 50% Sitewide - <br className={styles.break} /> Shop Online
                Now
              </h2>
              <p>Offer Available All Shoes & Products</p>
              <Link href="/products">Shop Now</Link>
            </div>
          </div>
          <div className={styles.imgDiv}>
            <span>NEW</span>
            <img src="/img/banner-img.jpg" alt="Banner image" />
          </div>
        </div>
      </div>
    </section>
  );
};
