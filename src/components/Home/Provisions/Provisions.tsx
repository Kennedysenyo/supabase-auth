import styles from "./Provisions.module.css";
import { RiSecurePaymentLine } from "react-icons/ri";
import { BiSupport } from "react-icons/bi";
import { FiTruck } from "react-icons/fi";
import { TbRosetteDiscount } from "react-icons/tb";

export const Provisions = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div>
          <FiTruck size={25} />
          <span>Primitive Mens Shoes</span>
        </div>
        <div>
          <RiSecurePaymentLine size={25} />
          <span>Secure Payment</span>
        </div>
        <div>
          <TbRosetteDiscount size={25} />
          <span>Order Discount</span>
        </div>
        <div>
          <BiSupport size={25} />
          <span>24x7 Online Support</span>
        </div>
      </div>
    </section>
  );
};
