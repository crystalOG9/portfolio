import React from "react";
import { getProcess } from "@/data";
import styles from "./process.module.css";

export function Process() {
  const stages = getProcess();

  return (
    <section
      id="process"
      className="editorial-section"
      aria-labelledby="process-heading"
    >
      <div className="container">
        <span className="script-eyebrow" aria-hidden="true">
          how i work
        </span>

        <div className={styles.header}>
          <h2 id="process-heading" className="section-heading">
            From sketch to <em>shipped.</em>
          </h2>
          <p className="section-kicker">Four-stage method</p>
        </div>

        <ol className={styles.stages}>
          {stages.map((stage) => (
            <li key={stage.id} className={styles.stage}>
              <span className={styles.number} aria-hidden="true">
                {stage.number}
              </span>
              <p className={styles.label}>{stage.label}</p>
              <h3 className={styles.title}>
                <span className="sr-only">{stage.number} — </span>
                {stage.title}
              </h3>
              <p className={styles.description}>{stage.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
