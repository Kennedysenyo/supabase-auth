"use client";

import Link from "next/link";
import styles from "./sidebar-link.module.css";
import { IconType } from "react-icons";
import { usePathname } from "next/navigation";

type Props = {
  icon: IconType;
  label: string;
  target: string;
};
export const SidebarLink = ({ icon: Icon, label, target }: Props) => {
  const pathname = usePathname();

  return (
    <Link
      className={`${styles.link} ${pathname === target ? styles.active : ""}`}
      href={target}
    >
      <Icon className={styles.icon} /> <span>{label}</span>
    </Link>
  );
};
