import React from "react";
import { getPersonalInfo } from "@/data";
import styles from "./footer.module.css";

export function Footer() {
  const personal = getPersonalInfo();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.copy}>
          © {new Date().getFullYear()} {personal.displayName} · Crafted with Next.js &amp; ink
        </span>
        <a href="#top" className={styles.backToTop}>
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
