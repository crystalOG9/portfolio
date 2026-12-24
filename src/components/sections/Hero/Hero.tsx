import React from "react";
import { getPersonalInfo } from "@/data";
import styles from "./hero.module.css";

export function Hero() {
  const personal = getPersonalInfo();

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-heading">
      <div className={`container ${styles.layout}`}>
        <div className={styles.leftCol}>
          <p className={styles.statusLine}>
            <span className={styles.statusDot} aria-hidden="true" />
            <span>
              {personal.statusText} · {personal.location}
            </span>
          </p>

          <h1 id="hero-heading" className={styles.headline}>
            {personal.headlinePrefix}
            <em>{personal.headlineEmphasis}</em>
            {personal.headlineSuffix}
          </h1>

          <p className={styles.lede}>{personal.lede}</p>

          <div className={styles.actions}>
            <a href="#work" className={styles.primaryAction}>
              <span>Selected projects</span>
              <span aria-hidden="true">→</span>
            </a>
            <a href="#contact" className={styles.secondaryAction}>
              Get in touch
            </a>
          </div>
        </div>
      </div>

      <div className={`container ${styles.bottomBar}`}>
        <span className={styles.roleNote}>
          {personal.eyebrow} · {personal.currentRole}
        </span>
        <span className={styles.scrollCue}>Scroll to dive ↓</span>
      </div>
    </section>
  );
}
