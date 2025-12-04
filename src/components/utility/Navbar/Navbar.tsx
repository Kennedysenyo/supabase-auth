"use client";

import filters from "@/utils/category-filter";
import Link from "next/link";
import styles from "./Navbar.module.css";
import { TbHomeCheck } from "react-icons/tb";
import { RiMenuSearchLine } from "react-icons/ri";
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaRegUser } from "react-icons/fa";

export const Navbar = () => {
  const filterNavElements = filters.map((filter) => (
    <li key={filter.id}>
      <Link href={filter.url}>{filter.name}</Link>
    </li>
  ));

  // Todo: check if you used the isMobile context anywhere or take it off
  return (
    <div>
      <div className={styles.container}>
        <nav className={styles.desktop}>
          <ul>
            {/* TODO: Cleanup code later */}
            {/* <li>
              <Link href="/">Home</Link>
            </li> */}
            {filterNavElements}
          </ul>
        </nav>

        <nav className={styles.mobile}>
          <ul>
            <li>
              <Link href="/">
                <TbHomeCheck size={20} />
                <small>Home</small>
              </Link>
            </li>
            <li>
              <Link href="/categories">
                <RiMenuSearchLine size={20} />
                <small>Categories</small>
              </Link>
            </li>
            <li>
              <Link href="/cart">
                <MdOutlineShoppingCart size={20} />
                <small>Cart</small>
              </Link>
            </li>
            <li>
              <Link href="/profile">
                <FaRegUser size={20} />
                <small>Account</small>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
};
