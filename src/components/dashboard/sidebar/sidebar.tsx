import Link from "next/link";
import styles from "./sidebar.module.css";
import Image from "next/image";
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
      </div>
    </div>
  );
};
