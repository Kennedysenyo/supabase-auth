import Link from "next/link";
import styles from "./Products.module.css";
import { IoSearchOutline } from "react-icons/io5";
import { CiHeart } from "react-icons/ci";
import { PiShoppingCartThin } from "react-icons/pi";

// export interface ProductsType {
//   name: string,
//   imgUrl: string,
//   category: string[],
//   price: string

// }

// type Props {
//   products: 
// }

export const Products = () => {
  return (
    <section>
      <div className={styles.container}>
        <h2>Top Picks on Sale</h2>
        <div className={styles.grid}>
          <Link href={`products/${""}`}>
            <div>
              <div className={styles.imgDiv}>
                <img src="/img/product1.webp" alt={"Product1"} />
              </div>
              <div className={styles.actionsDiv}>
                <button>
                  <IoSearchOutline size={22} />
                </button>
                <button>
                  <PiShoppingCartThin size={22} />
                </button>
                <button>
                  <CiHeart size={22} />
                </button>
              </div>
            </div>

            <small>Men/Women</small>
            <h4>Modern Smart Shoes</h4>
            <p>Ghc240.00</p>
          </Link>
          <Link href={`products/${""}`}>
            <div>
              <div className={styles.imgDiv}>
                <img src="/img/product2.webp" alt={"Product1"} />
              </div>
              <div className={styles.actionsDiv}>
                <button>
                  <IoSearchOutline size={22} />
                </button>
                <button>
                  <PiShoppingCartThin size={22} />
                </button>
                <button>
                  <CiHeart size={22} />
                </button>
              </div>
            </div>

            <small>Men/Women</small>
            <h4>Modern Smart Shoes</h4>
            <p>Ghc240.00</p>
          </Link>
          <Link href={`products/${""}`}>
            <div>
              <div className={styles.imgDiv}>
                <img src="/img/product3.jpg" alt={"Product1"} />
              </div>
              <div className={styles.actionsDiv}>
                <button>
                  <IoSearchOutline size={22} />
                </button>
                <button>
                  <PiShoppingCartThin size={22} />
                </button>
                <button>
                  <CiHeart size={22} />
                </button>
              </div>
            </div>

            <small>Men/Women</small>
            <h4>Modern Smart Shoes</h4>
            <p>Ghc240.00</p>
          </Link>
          <Link href={`products/${""}`}>
            <div>
              <div className={styles.imgDiv}>
                <img src="/img/product3.jpg" alt={"Product1"} />
              </div>
              <div className={styles.actionsDiv}>
                <button>
                  <IoSearchOutline size={22} />
                </button>
                <button>
                  <PiShoppingCartThin size={22} />
                </button>
                <button>
                  <CiHeart size={22} />
                </button>
              </div>
            </div>

            <small>Men/Women</small>
            <h4>Modern Smart Shoes</h4>
            <p>Ghc240.00</p>
          </Link>
          <Link href={`products/${""}`}>
            <div>
              <div className={styles.imgDiv}>
                <img src="/img/product3.jpg" alt={"Product1"} />
              </div>
              <div className={styles.actionsDiv}>
                <button>
                  <IoSearchOutline size={22} />
                </button>
                <button>
                  <PiShoppingCartThin size={22} />
                </button>
                <button>
                  <CiHeart size={22} />
                </button>
              </div>
            </div>

            <small>Men/Women</small>
            <h4>Modern Smart Shoes</h4>
            <p>Ghc240.00</p>
          </Link>
          <Link href={`products/${""}`}>
            <div>
              <div className={styles.imgDiv}>
                <img src="/img/product3.jpg" alt={"Product1"} />
              </div>
              <div className={styles.actionsDiv}>
                <button>
                  <IoSearchOutline size={22} />
                </button>
                <button>
                  <PiShoppingCartThin size={22} />
                </button>
                <button>
                  <CiHeart size={22} />
                </button>
              </div>
            </div>

            <small>Men/Women</small>
            <h4>Modern Smart Shoes</h4>
            <p>Ghc240.00</p>
          </Link>
        </div>
      </div>
    </section>
  );
};
