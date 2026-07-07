'use client';

import type { RefObject } from 'react';
import styles from './HeroSection.module.css';

type HeroSectionProps = {
  heroBlobRef: RefObject<HTMLDivElement | null>;
  heroArchRef: RefObject<HTMLDivElement | null>;
  featureRef: RefObject<HTMLDivElement | null>;
  statRef: RefObject<HTMLDivElement | null>;
};

function HeroIllustration() {
  return (
    <svg
      className={styles.illustration}
      viewBox="0 0 560 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="280" cy="420" rx="220" ry="26" fill="#071A33" opacity="0.08" />

      <rect x="94" y="302" width="372" height="92" rx="42" fill="#FFFFFF" opacity="0.96" />
      <rect x="122" y="318" width="88" height="40" rx="18" fill="#EAF5FF" />
      <rect x="350" y="318" width="88" height="40" rx="18" fill="#EAF5FF" />

      <ellipse cx="215" cy="292" rx="72" ry="54" fill="#FFFFFF" stroke="#071A33" strokeWidth="3" />
      <circle cx="198" cy="250" r="34" fill="#FFFFFF" stroke="#071A33" strokeWidth="3" />
      <path d="M170 230l-24-28" stroke="#071A33" strokeWidth="3" strokeLinecap="round" />
      <path d="M226 230l24-28" stroke="#071A33" strokeWidth="3" strokeLinecap="round" />
      <path d="M178 268c10 12 28 12 38 0" stroke="#0F2A4D" strokeWidth="3" strokeLinecap="round" />
      <path d="M162 312c10 18 28 28 44 28" stroke="#0F2A4D" strokeWidth="3" strokeLinecap="round" />
      <path d="M246 324c-8 18-14 34-18 56" stroke="#0F2A4D" strokeWidth="3" strokeLinecap="round" />
      <path d="M250 220c-12-18-16-42-6-62" stroke="#071A33" strokeWidth="3" strokeLinecap="round" />

      <ellipse cx="352" cy="296" rx="84" ry="58" fill="#FFFFFF" stroke="#071A33" strokeWidth="3" />
      <circle cx="352" cy="248" r="38" fill="#FFFFFF" stroke="#071A33" strokeWidth="3" />
      <path d="M322 228l-20-24" stroke="#071A33" strokeWidth="3" strokeLinecap="round" />
      <path d="M384 228l20-24" stroke="#071A33" strokeWidth="3" strokeLinecap="round" />
      <path d="M332 270c8 12 24 12 34 0" stroke="#0F2A4D" strokeWidth="3" strokeLinecap="round" />
      <path d="M316 316c12 14 24 24 38 30" stroke="#0F2A4D" strokeWidth="3" strokeLinecap="round" />
      <path d="M434 292c20-8 34-16 42-34" stroke="#0F2A4D" strokeWidth="3" strokeLinecap="round" />
      <path d="M390 250c20-26 28-54 20-86" stroke="#071A33" strokeWidth="3" strokeLinecap="round" />

      <circle cx="176" cy="246" r="7" fill="#0F2A4D" />
      <circle cx="218" cy="246" r="7" fill="#0F2A4D" />
      <circle cx="336" cy="248" r="7" fill="#0F2A4D" />
      <circle cx="370" cy="246" r="7" fill="#0F2A4D" />

      <path d="M100 360c28-10 62-10 90 0" stroke="#2F7FE5" strokeWidth="4" strokeLinecap="round" />
      <path d="M376 360c24-8 52-8 76 0" stroke="#2F7FE5" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export default function HeroSection({
  heroBlobRef,
  heroArchRef,
  featureRef,
  statRef,
}: HeroSectionProps) {
  return (
    <section className={styles.hero}>
      <div ref={heroBlobRef} className={styles.heroBlob} />
      <div className={styles.heroInner}>
        <span className={styles.eyebrow}>
        </span>
        <span className={styles.eyebrow}>
        </span>
        <span className={styles.eyebrow}>
        </span>
        <span className={styles.eyebrow}>
        </span>
        <span className={styles.eyebrow}>
        </span>
        
        <h1 className={styles.heroTitle}>
          Care for your pet <em>shouldn&rsquo;t wait</em> for an appointment
        </h1>
        <p className={styles.heroSub}>
          Talk to a licensed vet from your couch, get a treatment plan built around
          your pet&rsquo;s actual symptoms, and have prescriptions shipped to your door —
          memberships start at $7/month.
        </p>
        <div className={styles.heroCtas}>
          <button className={styles.ctaPrimary}>Talk to a vet</button>
          <button className={styles.ctaGhost}>See how it works</button>
        </div>

      </div>
    </section>
  );
}
