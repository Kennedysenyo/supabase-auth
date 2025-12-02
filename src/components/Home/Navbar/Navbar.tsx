"use client";

import filters from "@/utils/category-filter";
import Link from "next/link";
import styles from "./Navbar.module.css";
import { useMobile } from "@/hooks/useMobile";

export const Navbar = () => {
  const { isMobile } = useMobile();

  const filterNavElements = filters.map((filter) => (
    <li key={filter.id}>
      <Link href={filter.url}>{filter.name}</Link>
    </li>
  ));
  return (
    <div>
      {isMobile ? (
        <div>Mobile nav</div>
      ) : (
        <div className={styles.container}>
          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>
            {filterNavElements}
          </ul>
        </div>
      )}
    </div>
  );
};
