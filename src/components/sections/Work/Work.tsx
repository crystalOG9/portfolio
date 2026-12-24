"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { getProjects } from "@/data";
import type { ProjectItem } from "@/types";
import styles from "./work.module.css";

function ProjectCard({ project }: { project: ProjectItem }) {
  const ref = useRef<HTMLElement>(null);
  const [stamped, setStamped] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStamped(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);

    return () => io.disconnect();
  }, []);

  const shotContent = (
    <Image
      src={project.image}
      alt={project.imageAlt}
      width={1280}
      height={800}
      sizes="(max-width: 860px) 100vw, 56vw"
      className={styles.shotImg}
    />
  );

  return (
    <article
      ref={ref}
      className={`${styles.project} ${stamped ? styles.thud : ""}`}
    >
      {project.liveUrl ? (
        <a
          className={styles.shot}
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
        >
          {shotContent}
        </a>
      ) : (
        <div className={styles.shot} aria-hidden="true">
          {shotContent}
        </div>
      )}

      <div className={styles.projectBody}>
        <span className={styles.projectNo}>{project.number}</span>
        <h3 className={styles.projectTitle}>{project.title}</h3>
        <p className={styles.projectSummary}>{project.summary}</p>

        {project.liveUrl && project.linkLabel ? (
          <a
            className={styles.visit}
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.linkLabel} <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <span className={styles.pendingLink}>Live link coming soon</span>
        )}
      </div>

      <div
        className={`${styles.seal} ${stamped ? styles.sealStamped : ""}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 96 96" className={styles.sealSvg} focusable="false">
          <defs>
            <radialGradient id={`sealGrad-${project.id}`} cx="35%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#1b3a5f" />
              <stop offset="65%" stopColor="#0a192e" />
              <stop offset="100%" stopColor="#040b18" />
            </radialGradient>
          </defs>
          <path
            d="M48 4 C57 4, 63 8, 70 11 C77 14, 83 20, 86 28 C89 35, 92 41, 91 50 C90 59, 86 65, 82 72 C78 79, 71 84, 63 87 C55 90, 47 93, 39 90 C31 87, 23 85, 17 79 C11 73, 7 65, 5 57 C3 49, 4 40, 8 32 C12 24, 17 17, 25 12 C33 7, 39 4, 48 4 Z"
            fill={`url(#sealGrad-${project.id})`}
            stroke="rgba(226, 190, 118, 0.72)"
            strokeWidth="1.8"
          />
          <circle
            cx="48"
            cy="48"
            r="34"
            fill="none"
            stroke="rgba(95, 212, 200, 0.55)"
            strokeWidth="1.15"
            strokeDasharray="3 3"
          />
          <circle
            cx="48"
            cy="48"
            r="28"
            fill="none"
            stroke="rgba(226, 190, 118, 0.36)"
            strokeWidth="1"
          />
        </svg>
        <span className={styles.sealNumber}>{project.number}</span>
      </div>
    </article>
  );
}

export function Work() {
  const projects = getProjects();

  return (
    <section
      id="work"
      className="editorial-section"
      aria-labelledby="work-heading"
    >
      <div className="container">
        <span className="script-eyebrow" aria-hidden="true">
          selected work
        </span>

        <div className={styles.header}>
          <h2 id="work-heading" className="section-heading">
            Selected <em>projects.</em>
          </h2>
          <p className="section-kicker">
            01 — {String(projects.length).padStart(2, "0")} Builds
          </p>
        </div>

        <div className={styles.projects}>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
