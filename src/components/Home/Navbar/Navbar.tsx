"use client";

import filters from "@/utils/category-filter";
import Link from "next/link";
import styles from "./Navbar.module.css";
import { useIsMobile } from "@/hooks/useIsMobile";
import { IoMenu } from "react-icons/io5";
import { useOpenNav } from "@/hooks/useOpenNav";

export const Navbar = () => {
  const { isMobile } = useIsMobile();
  const { toggleNav } = useOpenNav();

  const filterNavElements = filters.map((filter) => (
    <li key={filter.id}>
      <Link href={filter.url}>{filter.name}</Link>
    </li>
  ));
  return (
    <div>
      <div className={styles.container}>
        {isMobile ? (
          <div className={styles.mobileButtonDiv}>
            <button onClick={toggleNav}>
              <IoMenu size={25} />
            </button>
          </div>
        ) : (
          <nav>
            <ul>
              {/* TODO: Cleanup code later */}
              {/* <li>
              <Link href="/">Home</Link>
            </li> */}
              {filterNavElements}
            </ul>
          </nav>
        )}
      </div>
    </div>
  );
};
