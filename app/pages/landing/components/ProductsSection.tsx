'use client';

import type { RefObject } from 'react';
import styles from './ProductsSection.module.css';
import Reveal from './Reveal';

type ProductsSectionProps = {
  products: Array<{ name: string; price: string }>;
  scrollTrack: (dir: 1 | -1) => void;
  trackRef: RefObject<HTMLDivElement | null>;
};

export default function ProductsSection({ products, scrollTrack, trackRef }: ProductsSectionProps) {
  return (
    <section id="products" className={styles.section}>
      <div className={styles.productsHeadRow}>
        <Reveal>
          <span className={styles.sectionEyebrow}>Pharmacy</span>
          <h2 className={styles.sectionTitle}>Top products, guaranteed low prices</h2>
        </Reveal>
        <div className={styles.carouselControls}>
          <button aria-label="Scroll left" className={styles.carouselBtn} onClick={() => scrollTrack(-1)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button aria-label="Scroll right" className={styles.carouselBtn} onClick={() => scrollTrack(1)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </div>

      <div className={styles.productsTrack} ref={trackRef}>
        {products.map((p, i) => (
          <Reveal key={p.name} delay={i * 60} className={styles.productCard}>
            <div className={styles.productThumb}>
              <svg width="46" height="46" viewBox="0 0 24 24" fill="none">
                <rect x="6" y="3" width="12" height="18" rx="3" stroke="#0077B6" strokeWidth="1.6" />
                <path d="M6 8h12" stroke="#0077B6" strokeWidth="1.6" />
              </svg>
            </div>
            <div className={styles.productName}>{p.name}</div>
            <div className={styles.productPrice}>{p.price}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
