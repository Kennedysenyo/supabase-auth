import { ProductsList } from "@/components/utility/ProductsList/ProductsList";
import styles from "./Products.module.css";
import { products } from "@/utils/data";

type Prop = {
  title: string;
};
export const Products = ({ title }: Prop) => {
  return (
    <section>
      <div className={styles.container}>
        <h2>{title}</h2>
        <ProductsList products={products} />
      </div>
    </section>
  );
};
