import React from "react";
import { getCapabilities } from "@/data";
import styles from "./skills.module.css";

export function Skills() {
  const capabilities = getCapabilities();

  return (
    <section
      id="skills"
      className="editorial-section"
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <span className="script-eyebrow" aria-hidden="true">
          what i do
        </span>

        <div className={styles.header}>
          <h2 id="skills-heading" className="section-heading">
            Disciplines &amp; <em>craft.</em>
          </h2>
          <p className="section-kicker">01 — 05 Capabilities</p>
        </div>

        <ol className={styles.list}>
          {capabilities.map((group) => (
            <li key={group.id} className={styles.row}>
              <span className={styles.number} aria-hidden="true">
                {group.number}
              </span>

              <div className={styles.titleGroup}>
                <h3 className={styles.title}>{group.title}</h3>
                <p className={styles.summary}>{group.summary}</p>
              </div>

              <ul className={styles.tags} aria-label={`${group.title} technologies`}>
                {group.skills.map((skill) => (
                  <li key={skill} className={styles.tag}>
                    {skill}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
