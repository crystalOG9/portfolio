import React from "react";
import { getEducation, getPersonalInfo } from "@/data";
import styles from "./about.module.css";

export function About() {
  const personal = getPersonalInfo();
  const [education] = getEducation();

  return (
    <section
      id="about"
      className="editorial-section"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <span className="script-eyebrow" aria-hidden="true">
          about
        </span>

        <div className={styles.grid}>
          <div className={styles.left}>
            <h2 id="about-heading" className="section-heading">
              {personal.aboutHeadline}
            </h2>
          </div>

          <div className={styles.right}>
            {personal.bio.map((paragraph, index) => (
              <p key={index} className={styles.paragraph}>
                {paragraph}
              </p>
            ))}

            <div className={styles.metaRow}>
              {education && (
                <div className={styles.metaBlock}>
                  <span className={styles.metaLabel}>Education</span>
                  <span className={styles.metaValue}>{education.degree}</span>
                  <span className={styles.metaSub}>
                    {education.institution} · {education.period}
                  </span>
                </div>
              )}

              <div className={styles.metaBlock}>
                <span className={styles.metaLabel}>Focus Areas</span>
                <p className={styles.interests}>
                  {personal.interests.join(" · ")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
