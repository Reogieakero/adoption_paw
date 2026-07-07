'use client';

import styles from './PlansSection.module.css';
import Reveal from './Reveal';

type Plan = {
  key: 'anxiety' | 'allergy' | 'mobility';
  name: string;
  tag: string;
};

type PlansSectionProps = {
  plans: Plan[];
};

function PlanArt({ variant }: { variant: 'anxiety' | 'allergy' | 'mobility' }) {
  const paths: Record<string, string> = {
    anxiety: 'M20 300 Q120 180 220 260 T420 220',
    allergy: 'M10 260 Q140 320 260 220 T460 260',
    mobility: 'M0 240 Q160 160 260 240 T480 200',
  };

  return (
    <svg
      className={styles.planIllustration}
      viewBox="0 0 480 320"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="480" height="320" fill="#0A1F44" />
      <circle cx="380" cy="60" r="140" fill="#0077B6" opacity="0.55" />
      <circle cx="80" cy="280" r="160" fill="#4169E1" opacity="0.4" />
      <path
        d={paths[variant]}
        stroke="#FFFFF0"
        strokeWidth="3"
        fill="none"
        opacity="0.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function PlansSection({ plans }: PlansSectionProps) {
  return (
    <section id="plans" className={styles.section}>
      <Reveal className={styles.sectionHead}>
        <span className={styles.sectionEyebrow}>Customized care</span>
        <h2 className={styles.sectionTitle}>Built around what your pet is feeling</h2>
        <p className={styles.sectionSub}>
          Tell us the symptoms, and a licensed vet designs a plan around them —
          diet, medication, and follow-up visits included.
        </p>
      </Reveal>
      <div className={styles.plansGrid}>
        {plans.map((p, i) => (
          <Reveal key={p.key} delay={i * 90} className={styles.planCard}>
            <PlanArt variant={p.key} />
            <span className={styles.planTag}>{p.tag}</span>
            <div className={styles.planName}>{p.name}</div>
            <span className={styles.planCta}>
              View plan
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
