"use client";

import styles from "./Header.module.css";
import { BsTelephone } from "react-icons/bs";
import { SlEnvolopeLetter } from "react-icons/sl";
import { CiUser } from "react-icons/ci";

import { User } from "@supabase/supabase-js";
import { useMobile } from "@/hooks/useMobile";

type Props = {
  user: User | null;
};
export const Header = ({ user }: Props) => {
  const { isMobile } = useMobile();
  return (
    <header className={styles.header}>
      <div className={styles.topNav}>
        <div className={styles.container}>
          <p>Nation Wide Deliver and Free Return</p>

          <div>
            <div>
              <BsTelephone size={19} className={styles.icon} /> +233-545-744-331
            </div>

            {!isMobile && (
              <>
                |
                <div>
                  <SlEnvolopeLetter size={19} className={styles.icon} />
                  contact@kencding.dev
                </div>
              </>
            )}

            {user && (
              <>
                |
                <div>
                  <CiUser size={19} className={styles.icon} /> Account
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
