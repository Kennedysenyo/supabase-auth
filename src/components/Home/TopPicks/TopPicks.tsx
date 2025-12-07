import { ProductsList } from "@/components/utility/ProductsList/ProductsList";
import styles from "./TopPicks.module.css";
import { products } from "@/utils/data";

export const TopPicks = () => {
  return (
    <section>
      <div className={styles.container}>
        <h2>Top Picks on Sale</h2>
        <ProductsList products={products} />
      </div>
    </section>
  );
};
