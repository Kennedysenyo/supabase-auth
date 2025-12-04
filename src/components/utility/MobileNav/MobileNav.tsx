"use client";

import { useOpenNav } from "@/hooks/useOpenNav";
import navLinks from "@/utils/category-filter";
import Link from "next/link";
import styles from "./MobileNav.module.css";

export const MobileNav = () => {
  const { isOpen } = useOpenNav();
  const navElements = navLinks
    .filter((l) => l.id !== 1)
    .map((navLink) => (
      <li key={navLink.id}>
        <Link href={navLink.url}>{navLink.name}</Link>
      </li>
    ));
  return (
    <div className={isOpen ? styles.mobileNav : styles.active}>
      <nav>
        <ul>{navElements}</ul>
      </nav>
    </div>
  );
};
