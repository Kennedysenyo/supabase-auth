import { ProductsList } from "@/components/utility/ProductsList/ProductsList";
import { products } from "@/utils/data";
import styles from "./BestSeller.module.css";

export const BestSeller = () => {
  return (
    <section>
      <div className={styles.container}>
        <h2>Top Picks on Sale</h2>
        <ProductsList products={products.slice(0, 3)} />
      </div>
    </section>
  );
};
