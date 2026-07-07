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

  const plans = [
    {
      key: 'anxiety' as const,
      name: "Loosen the leash — Anxiety plan",
      tag: 'Pacing · Hiding · Panting',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80',
      description: 'Support anxious pets with calm routines, soothing spaces, and behaviors that help them relax.',
      href: '/plans/anxiety',
    },
    {
      key: 'allergy' as const,
      name: 'Clear skin, calm coat — Allergy plan',
      tag: 'Itching · Redness · Hot spots',
      image: 'https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=1200&q=80',
      description: 'Manage seasonal and food allergies with gentle care, hypoallergenic routines, and comfort tips.',
      href: '/plans/allergy',
    },
    {
      key: 'mobility' as const,
      name: 'Keep them moving — Mobility plan',
      tag: 'Stiffness · Slow to rise',
      image: 'https://images.unsplash.com/photo-1557180295-76eee20ae8d6?auto=format&fit=crop&w=1200&q=80',
      description: 'Build strength and flexibility through gentle support, joint care, and activity guidance.',
      href: '/plans/mobility',
    },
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
      <ProductsSection />
      <PlansSection plans={plans} />
      <CtaSection />
      <Footer />
    </div>
  );
}
