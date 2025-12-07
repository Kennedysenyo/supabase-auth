import { ProductsList } from "@/components/utility/ProductsList/ProductsList";
import { products } from "@/utils/data";
import styles from "./BestSeller.module.css";
import Link from "next/link";

export const BestSeller = () => {
  return (
    <section>
      <div className={styles.container}>
        <h2>Best Seller</h2>
        <ProductsList products={products.slice(0, 3)} />
        <Link href="/products">View More Collections</Link>
      </div>
    </section>
  );
};
