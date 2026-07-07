'use client';

import styles from './CtaSection.module.css';
import Reveal from './Reveal';

export default function CtaSection() {
  return (
    <Reveal as="section" className={styles.ctaBanner}>
      <div className={styles.ctaBannerGlow} />
      <h2 className={styles.ctaBannerTitle}>Your pet&rsquo;s vet is one video call away</h2>
      <p className={styles.ctaBannerSub}>
        Join mizo and get your first consult this week — no clinic, no waiting room.
      </p>
      <button className={styles.ctaBannerBtn}>Talk to a mizo vet</button>
    </Reveal>
  );
}
