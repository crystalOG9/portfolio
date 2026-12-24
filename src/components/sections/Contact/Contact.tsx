"use client";

import React, { useState } from "react";
import { getContactConfig, getPersonalInfo } from "@/data";
import styles from "./contact.module.css";

export function Contact() {
  const personal = getPersonalInfo();
  const contact = getContactConfig();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="editorial-section"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <span className="script-eyebrow" aria-hidden="true">
          {contact.scriptEyebrow}
        </span>

        <div className={styles.letter}>
          <div className={styles.grid}>
            <div className={styles.left}>
              <h2 id="contact-heading" className={styles.headline}>
                {contact.headline}
              </h2>

              <div className={styles.signoffWrap}>
                <span className={styles.signoffMeta}>Warm regards,</span>
                <span className={styles.signoff}>{contact.signoff}</span>
              </div>
            </div>

            <div className={styles.right}>
              <div className={styles.fields}>
                <div className={styles.field}>
                  <p className={styles.label}>{contact.emailLabel}</p>
                  <div className={styles.emailRow}>
                    <a className={styles.email} href={`mailto:${personal.email}`}>
                      {personal.email}
                    </a>
                    <button
                      type="button"
                      className={styles.copyBtn}
                      onClick={handleCopy}
                      aria-live="polite"
                    >
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>

                <div className={styles.field}>
                  <p className={styles.label}>{contact.locationLabel}</p>
                  <p className={styles.valueText}>{personal.location}</p>
                </div>

                {personal.socials.instagram && (
                  <div className={styles.field}>
                    <p className={styles.label}>{contact.socialLabel}</p>
                    <a
                      className={styles.socialLink}
                      href={personal.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @piyuxh.3xe <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                )}
              </div>

              <div className={styles.sealRow}>
                <svg
                  className={styles.waxSeal}
                  viewBox="0 0 80 80"
                  aria-hidden="true"
                  focusable="false"
                >
                  <circle cx="40" cy="40" r="36" fill="rgba(10, 24, 46, 0.86)" stroke="var(--wax)" strokeWidth="1.5" />
                  <circle
                    cx="40"
                    cy="40"
                    r="29"
                    fill="none"
                    stroke="rgba(226, 190, 118, 0.48)"
                    strokeWidth="1.1"
                  />
                  <text
                    x="40"
                    y="50"
                    textAnchor="middle"
                    fill="#eef5ff"
                    fontFamily="Georgia, 'Times New Roman', serif"
                    fontSize="30"
                    fontWeight="600"
                  >
                    {contact.sealMonogram}
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
