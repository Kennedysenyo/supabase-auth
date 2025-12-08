import Link from "next/link";
import styles from "./Footer.module.css";
import { ChangeThemeBtn } from "../ChangeThemeBtn/ChangeThemeBtn";

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <ChangeThemeBtn />
        <div className={styles.grid}>
          <div>
            <h3>About Us</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed, sit
              deserunt. Eos fugit delectus consequuntur excepturi architecto
              impedit omnis et at facilis, asperiores mollitia eligendi libero,
              cupiditate eum minima expedita.
            </p>
          </div>
          <div>
            <div>
              <h3>Quick Links</h3>
              <ul>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/products?new=true">New Arrival</Link>
                </li>
                <li>
                  <Link href="/products?exclusive?true">Esclusive</Link>
                </li>
                <li>
                  <Link href="/products?men=true">Men</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3>More About</h3>
              <ul>
                <li>
                  <Link href="/products?women=true">Women</Link>
                </li>
                <li>
                  <Link href="/products?kids=true">Kids</Link>
                </li>
                <li>
                  <Link href="/products?brands=true">Brands</Link>
                </li>
                <li>
                  <Link href="/products?incoming=true">Coming Soon</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3>Contact Us</h3>
              <ul>
                <li>+233 545-744-331</li>
                <li>contact@kencoding.dev</li>
              </ul>
            </div>
          </div>
        </div>
        <hr />
        <p>
          Copyright@ {new Date().getFullYear()} kencoding.dev. All rights
          reserved
        </p>
      </div>
    </footer>
  );
};
