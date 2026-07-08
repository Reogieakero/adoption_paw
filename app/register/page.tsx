"use client";

import Link from 'next/link';
import Button from '../components/ui/Button'; 
import styles from './register.module.css';

export default function RegisterPage() {
  return (
    <main className={styles.container}>
      
      {/* Left side form elements built out flat on top of high-visibility graphic structural backdrop */}
      <div className={styles.formSide}>
        <div className={styles.formWrapper}>
          
          <div className={styles.windowDots}>
            <span className={`${styles.dot} ${styles.dotRed}`} />
            <span className={`${styles.dot} ${styles.dotYellow}`} />
            <span className={`${styles.dot} ${styles.dotGreen}`} />
          </div>

          <h1 className={styles.title}>Create an account</h1>
          <p className={styles.subtitle}>
            Let&apos;s get started with your custom profile setups
          </p>

          <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
            
            <div className={styles.row}>
              <div className={styles.inputGroup}>
                <label htmlFor="firstName" className={styles.label}>First Name</label>
                <input 
                  type="text" 
                  id="firstName" 
                  className={styles.input} 
                  placeholder="Jane" 
                  required 
                />
              </div>
              
              <div className={styles.inputGroup}>
                <label htmlFor="lastName" className={styles.label}>Last Name</label>
                <input 
                  type="text" 
                  id="lastName" 
                  className={styles.input} 
                  placeholder="Doe" 
                  required 
                />
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="email" className={styles.label}>Email Address</label>
              <input 
                type="email" 
                id="email" 
                className={styles.input} 
                placeholder="Your email address" 
                required 
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="password" className={styles.label}>Password</label>
              <input 
                type="password" 
                id="password" 
                className={styles.input} 
                placeholder="Your Password" 
                minLength={8}
                required 
              />
            </div>

            <p className={styles.legalText}>
              By clicking to sign up, you agree to our{' '}
              <Link href="/terms" className={styles.link}>Terms of Service</Link> and{' '}
              <Link href="/privacy" className={styles.link}>Privacy Policy</Link>.
            </p>

            <Button type="submit" variant="solid" className={styles.submitButton}>
              Create Account
            </Button>
          </form>

          <p className={styles.footer}>
            Already have an account?{' '}
            <Link href="/login" className={styles.link}>
              Sign In
            </Link>
          </p>
        </div>
      </div>

      {/* Right side clean isolated card block housing the dog photo directly */}
      <div className={styles.imageSide}>
        <div className={styles.imageCard}>
          <img 
            src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=1000&h=1500" 
            alt="Dog Portrait" 
            className={styles.petImage}
          />
        </div>
      </div>

    </main>
  );
}