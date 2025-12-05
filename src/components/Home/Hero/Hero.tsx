import Link from "next/link";
import styles from "./Hero.module.css";

export const Hero = () => {
  // TODO: Make hero a carousel
  return (
    <section>
      <div className={styles.container}>
        <div>
          <div>
            <p>Sale up to 50%</p>
            <h1>
              Exclusive Sneaker <br />
              Collection
            </h1>
            <Link href="/products">View Our Collections</Link>
          </div>
        </div>
      </div>
    </section>
  );
};
