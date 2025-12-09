"use client";

import { filters } from "@/utils/data";
import Link from "next/link";
import styles from "./Navbar.module.css";
import { TbHomeCheck } from "react-icons/tb";
import { RiMenuSearchLine } from "react-icons/ri";
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaRegUser } from "react-icons/fa";
import { usePathname, useSearchParams } from "next/navigation";

export const Navbar = () => {
  const pathname = usePathname();
  const query = useSearchParams();
  const category = query.get("category") || "";

  const filterNavElements = filters.map((filter) => (
    <li key={filter.id}>
      <Link
        href={filter.url}
        className={
          pathname === filter.url ||
          `${pathname}?category=${category}` === filter.url
            ? styles.active
            : ""
        }
      >
        {filter.name}
      </Link>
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
              <Link href="/" className={pathname === "/" ? styles.active : ""}>
                <TbHomeCheck size={20} />
                <small className={pathname === "/" ? styles.active : ""}>
                  Home
                </small>
              </Link>
            </li>
            <li>
              <Link
                href="/categories"
                className={pathname === "/categories" ? styles.active : ""}
              >
                <RiMenuSearchLine size={20} />
                <small
                  className={pathname === "/categories" ? styles.active : ""}
                >
                  Categories
                </small>
              </Link>
            </li>
            <li>
              <Link
                href="/cart"
                className={pathname === "/cart" ? styles.active : ""}
              >
                <MdOutlineShoppingCart size={20} />
                <small className={pathname === "/cart" ? styles.active : ""}>
                  Cart
                </small>
              </Link>
            </li>
            <li>
              <Link
                href="/profile"
                className={pathname === "/profile" ? styles.active : ""}
              >
                <FaRegUser size={20} />
                <small className={pathname === "/profile" ? styles.active : ""}>
                  Account
                </small>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
};
