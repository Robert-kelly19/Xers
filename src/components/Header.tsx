'use client';

import Link from 'next/link';
import { useState } from 'react';
import styles from './Header.module.css';
import Image from 'next/image';
import { useCart } from './CartContext';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount, openDrawer } = useCart();

  return (
    <>
      <div className={styles.marquee}>
        <div className={styles.marqueeTrack}>
          <span>JULY 24 • Mic Monsta Ultimate Hip Hop Experience •</span>
          <span>JULY 24 • Mic Monsta Ultimate Hip Hop Experience •</span>
        </div>
      </div>
      <header className={styles.header}>
      <div className={`container ${styles.headerInner}`}>
        <div className={styles.left}>
          <button 
            className={styles.hamburger} 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
          </button>
          <nav className={styles.desktopNav}>
            <Link href="/shop" className={styles.navLink}>Shop</Link>
            {/* <Link href="/about" className={styles.navLink}>About Us</Link> */}
            <Link href="/collections" className={styles.navLink}>Collections</Link>
          </nav>
        </div>

        <div className={styles.logo}>
          <Link href="/"><Image src="/images/logo.png" width={100} height={100} alt="Logo"></Image></Link>
        </div>

        <div className={styles.right}>
          {/* <button className={styles.iconBtn} aria-label="Search">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <Link href="/account" className={`${styles.iconBtn} ${styles.hideMobile}`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link> */}
          <button className={styles.iconBtn} aria-label="Cart" onClick={openDrawer}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 20C9 20.5523 8.55228 21 8 21C7.44772 21 7 20.5523 7 20C7 19.4477 7.44772 19 8 19C8.55228 19 9 19.4477 9 20ZM20 20C20 20.5523 19.5523 21 19 21C18.4477 21 18 20.5523 18 20C18 19.4477 18.4477 19 19 19C19.5523 19 20 19.4477 20 20ZM3 3H5L5.4 5M5.4 5H21L19 14H6.3M5.4 5L6.3 14M6.3 14L5.25 16H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className={styles.cartBadge}>{cartCount}</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className={styles.mobileMenu}>
          <nav className={styles.mobileNav}>
            <Link href="/shop" onClick={() => setIsMobileMenuOpen(false)}>Shop</Link>
            {/* <Link href="/about" onClick={() => setIsMobileMenuOpen(false)}>About Us</Link> */}
            <Link href="/collections" onClick={() => setIsMobileMenuOpen(false)}>Collections</Link>
          </nav>
        </div>
      )}
      </header>
    </>
  );
}
