"use client";

import styles from "./Header.module.css";
import { BsTelephone } from "react-icons/bs";
import { SlEnvolopeLetter } from "react-icons/sl";
import { CiHeart, CiUser } from "react-icons/ci";

import { User } from "@supabase/supabase-js";
import { useIsMobile } from "@/hooks/useIsMobile";
import Link from "next/link";
import { IoSearchOutline } from "react-icons/io5";
import { PiShoppingCartThin } from "react-icons/pi";

type Props = {
  user: User | null;
};
export const Header = ({ user }: Props) => {
  const { isMobile } = useIsMobile();
  return (
    <header className={styles.header}>
      {/* Top Nav */}
      <div className={styles.topNav}>
        <div className={styles.container}>
          {/* TODO: Make the top nav a marquee on mobile. 
          TODO: Add animation to icons */}
          <p>Nation Wide Delivery and Free Return</p>

          <div>
            <div>
              <BsTelephone size={16} className={styles.icon} /> +233-545-744-331
            </div>

            {!isMobile && (
              <>
                |
                <div>
                  <SlEnvolopeLetter size={15} className={styles.icon} />
                  contact@kencding.dev
                </div>
              </>
            )}

            {user && (
              <>
                |
                <Link href="/profile">
                  <CiUser size={16} className={styles.icon} /> Account
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Search bar section */}
      <div>
        <div className={styles.searchBarDiv}>
          <Link href="/" className={styles.logoDiv}>
            <div className={styles.logo}>
              <img src="/img/logos/logo-small.png" alt="logo" />
            </div>
            <span>GYM Purpose</span>
          </Link>

          <form className={styles.searchBar}>
            <input
              type="search"
              name="search"
              aria-label="Search products"
              placeholder="Search here..."
            />
            <button>
              <IoSearchOutline size={19} />
            </button>
          </form>

          <div className={styles.cartAndFavDiv}>
            <Link href="/products?favorites=true">
              <CiHeart size={22} />
            </Link>
            <Link href="/cart">
              <PiShoppingCartThin size={22} />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
