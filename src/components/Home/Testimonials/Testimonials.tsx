import { FaQuoteRight } from "react-icons/fa";
import styles from "./Testimonials.module.css";

export const Testimonials = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2>What Our Clients Say About Us</h2>
        <div>
          <div>
            <FaQuoteRight className={styles.icon} />
            <p>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Amet
              aliquid eos repellendus. Provident unde dolores iste assumenda in
              doloremque perspiciatis nam saepe. Qui unde quam voluptate ut
              tempora, nesciunt ea.
            </p>
            <div>
              <p>Michael Ayeh Boahen</p>
              <small>3 days ago</small>
            </div>
          </div>
          <div>
            <FaQuoteRight className={styles.icon} />
            <p>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Amet
              aliquid eos repellendus. Provident unde dolores iste assumenda in
              doloremque perspiciatis nam saepe. Qui unde quam voluptate ut
              tempora, nesciunt ea.
            </p>
            <div>
              <p>Thomas Eddison</p>
              <small>3 days ago</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
