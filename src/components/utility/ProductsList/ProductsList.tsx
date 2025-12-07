import Link from "next/link";
import { IoSearchOutline } from "react-icons/io5";
import { CiHeart } from "react-icons/ci";
import { PiShoppingCartThin } from "react-icons/pi";

import styles from "./ProductsList.module.css";

export interface ProductsType {
  id: number;
  name: string;
  imgUrl: string;
  categories: string[];
  price: string;
}

type Props = {
  products: ProductsType[];
};

export const ProductsList = ({ products }: Props) => {
  const productsListElements = products.map((prod) => (
    <li key={prod.id}>
      <Link href={`products/${prod.id}`}>
        <div>
          <div className={styles.imgDiv}>
            <img src={prod.imgUrl} alt={`${prod.name}`} />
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

        <small>{prod.categories.join("/")}</small>
        <h4>{prod.name}</h4>
        <p>₵ {prod.price}</p>
      </Link>
    </li>
  ));
  return <ul className={styles.grid}>{productsListElements}</ul>;
};
