"use client";

import React, { useEffect, useState } from "react";
import { getNavigation, getPersonalInfo } from "@/data";
import styles from "./navbar.module.css";

export function Navbar() {
  const personal = getPersonalInfo();
  const navigation = getNavigation();
  const firstName = personal.displayName.split(" ")[0] || personal.displayName;

  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sentinel = document.createElement("div");
    sentinel.setAttribute("aria-hidden", "true");
    sentinel.style.cssText =
      "position:absolute;top:0;left:0;width:1px;height:28px;pointer-events:none;";
    document.body.prepend(sentinel);

    const observer = new IntersectionObserver(
      ([entry]) => {
        setScrolled(!entry.isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(sentinel);

    return () => {
      observer.disconnect();
      sentinel.remove();
    };
  }, []);

  useEffect(() => {
    const sections = navigation
      .map((item) => item.href.replace(/^#/, ""))
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0, 0.25, 0.5, 0.75] }
    );

    sections.forEach((sec) => io.observe(sec));
    return () => io.disconnect();
  }, [navigation]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header
        className={`${styles.header} ${scrolled ? styles.headerScrolled : ""}`}
      >
        <div className={`container ${styles.inner}`}>
          <a
            className={styles.wordmark}
            href="#top"
            aria-label={`${personal.displayName}, back to top`}
          >
            {firstName}
          </a>

          <nav className={styles.nav} aria-label="Main navigation">
            {navigation.map((item) => {
              const targetId = item.href.replace(/^#/, "");
              const isActive = activeId === targetId;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`${styles.navLink} ${
                    isActive ? styles.navLinkActive : ""
                  }`}
                  aria-current={isActive ? "location" : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-haspopup="dialog"
            onClick={() => setMenuOpen(true)}
          >
            Menu
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          className={styles.mobileBackdrop}
          role="dialog"
          aria-modal="true"
          id="mobile-menu"
          aria-label="Mobile navigation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMenuOpen(false);
          }}
        >
          <div className={styles.mobileDrawer}>
            <div className={styles.drawerHeader}>
              <span className={styles.drawerTitle}>{firstName}</span>
              <button
                type="button"
                className={styles.drawerClose}
                onClick={() => setMenuOpen(false)}
              >
                Close
              </button>
            </div>
            <ul className={styles.drawerList}>
              {navigation.map((item, idx) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={styles.drawerLink}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{item.label}</span>
                    <span className={styles.drawerIndex}>
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
