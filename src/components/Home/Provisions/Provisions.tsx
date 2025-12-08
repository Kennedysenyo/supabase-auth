import { PiShoppingCartThin } from "react-icons/pi";
import styles from "./Provisions.module.css";

export const Provisions = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div>
          <PiShoppingCartThin size={25} />
          <span>Primitive Mens Shoes</span>
        </div>
        <div>
          <PiShoppingCartThin size={25} />
          <span>Secure Payment</span>
        </div>
        <div>
          <PiShoppingCartThin size={25} />
          <span>Order Discount</span>
        </div>
        <div>
          <PiShoppingCartThin size={25} />
          <span>24x7 Online Support</span>
        </div>
      </div>
    </section>
  );
};
