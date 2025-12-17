"use client";

import Link from "next/link";
import styles from "./sidebar.module.css";
import Image from "next/image";
import { SidebarLink } from "@/components/utility/sidebarLink/sidebar-link";
import { BiHome } from "react-icons/bi";
import { FiPackage } from "react-icons/fi";
import { AiOutlineProduct } from "react-icons/ai";
import { TbUsersGroup } from "react-icons/tb";

export const Sidebar = () => {
  return (
    <div>
      <div className={styles.desktop}>
        <Link className={styles.logoLink} href="/dashboard">
          <div className={styles.imgDiv}>
            <Image
              src="/img/logos/logo-small.png"
              alt="gymp purpose logo"
              fill
              objectFit="cover"
            />
          </div>
          <h1>GYM Purpose</h1>
        </Link>
        <SidebarLink icon={BiHome} label="Home" target="/dashboard" />
        <SidebarLink
          icon={FiPackage}
          label="Orders"
          target="/dashboard/orders"
        />
        <SidebarLink
          icon={AiOutlineProduct}
          label="Products"
          target="/dashboard/products"
        />
        <SidebarLink
          icon={TbUsersGroup}
          label="Customers"
          target="/dashboard/customers"
        />
        <div></div>
      </div>
    </div>
  );
};
