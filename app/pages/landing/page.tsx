'use client';

import { useEffect, useRef, useState } from 'react';
import Footer from '../../components/Footer';
import Navbar from '../../components/Navbar';
import CtaSection from './components/CtaSection';
import HeroSection from './components/HeroSection';
import PlansSection from './components/PlansSection';
import ProcessSection from './components/ProcessSection';
import ProductsSection from './components/ProductsSection';
import styles from './page.module.css';

export default function Page() {
  const [navScrolled, setNavScrolled] = useState(false);
  const heroBlobRef = useRef<HTMLDivElement | null>(null);
  const heroArchRef = useRef<HTMLDivElement | null>(null);
  const featureRef = useRef<HTMLDivElement | null>(null);
  const statRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;

    const onScroll = () => {
      setNavScrolled(window.scrollY > 12);
      if (reduce) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (heroBlobRef.current) {
          heroBlobRef.current.style.transform = `translateY(${y * 0.18}px)`;
        }
        if (heroArchRef.current) {
          const t = Math.min(y * 0.05, 24);
          heroArchRef.current.style.transform = `translateY(${-t}px) scale(${1 + Math.min(y, 300) * 0.00012})`;
        }
        if (featureRef.current) {
          featureRef.current.style.transform = `translateY(${Math.min(y * 0.08, 20)}px)`;
        }
        if (statRef.current) {
          statRef.current.style.transform = `translateY(${-Math.min(y * 0.06, 16)}px)`;
        }
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTrack = (dir: 1 | -1) => {
    trackRef.current?.scrollBy({ left: dir * 240, behavior: 'smooth' });
  };

  const products = [
    { name: 'Trazodone (Rx)', price: '$0.12 / tablet' },
    { name: 'Douxo S3 PYO Mousse', price: '$28.12' },
    { name: 'Fluoxetine (Rx)', price: '$0.13 / tablet' },
    { name: 'Douxo S3 PYO Shampoo', price: '$38.91' },
    { name: 'Gabapentin (Rx)', price: '$0.18 / tablet' },
  ];

  const plans = [
    { key: 'anxiety' as const, name: "Loosen the leash — Anxiety plan", tag: 'Pacing · Hiding · Panting' },
    { key: 'allergy' as const, name: 'Clear skin, calm coat — Allergy plan', tag: 'Itching · Redness · Hot spots' },
    { key: 'mobility' as const, name: 'Keep them moving — Mobility plan', tag: 'Stiffness · Slow to rise' },
  ];

  return (
    <div className={styles.page}>
      <Navbar navScrolled={navScrolled} />
      <HeroSection
        heroBlobRef={heroBlobRef}
        heroArchRef={heroArchRef}
        featureRef={featureRef}
        statRef={statRef}
      />
      <ProcessSection />
      <ProductsSection products={products} scrollTrack={scrollTrack} trackRef={trackRef} />
      <PlansSection plans={plans} />
      <CtaSection />
      <Footer />
    </div>
  );
}
