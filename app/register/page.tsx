"use client";

import { useState } from 'react';
import Link from 'next/link';
import Button from '../components/ui/Button';
import FormInput from '../components/ui/FormInput';
import FormRow from '../components/ui/FormRow';
import Checkbox from '../components/ui/Checkbox';
import Divider from '../components/ui/Divider';
import GoogleButton from '../components/ui/GoogleButton';
import AuthLayout from '../components/layout/AuthLayout';
import styles from './register.module.css';

export default function RegisterPage() {
  const [isAgreed, setIsAgreed] = useState(false);

  return (
    <AuthLayout mode="register">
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

        <FormRow>
          <FormInput id="firstName" type="text" label="First Name" required />
          <FormInput id="lastName" type="text" label="Last Name" required />
        </FormRow>

        <FormInput id="email" type="email" label="Email Address" required />

        <FormInput id="password" type="password" label="Password" minLength={8} required />

        <Checkbox
          id="termsAgreement"
          checked={isAgreed}
          onChange={(e) => setIsAgreed(e.target.checked)}
        >
          By clicking to sign up, you agree to our{' '}
          <Link href="/terms" className={styles.link}>Terms of Service</Link> and{' '}
          <Link href="/privacy" className={styles.link}>Privacy Policy</Link>.
        </Checkbox>

        <Button
          type="submit"
          variant="solid"
          className={styles.submitButton}
          disabled={!isAgreed}
        >
          Create Account
        </Button>

        <Divider />

        <GoogleButton
          label="Sign up with Google"
          onClick={() => alert('Google authentication triggered')}
        />
      </form>

      <p className={styles.footer}>
        Already have an account?{' '}
        <Link href="/login" className={styles.link}>
          Sign In
        </Link>
      </p>
    </AuthLayout>
  );
}