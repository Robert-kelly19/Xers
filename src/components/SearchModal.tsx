'use client';

import { useState } from 'react';
import styles from './SearchModal.module.css';

export default function SearchModal() {
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <div className={styles.header}>
          <button className={styles.closeBtn} onClick={() => setIsOpen(false)}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        
        <div className={styles.searchContainer}>
          <input 
            type="text" 
            className={styles.searchInput} 
            placeholder="WHAT ARE YOU LOOKING FOR?" 
            autoFocus 
          />
          <span className={styles.searchLine}></span>
        </div>

        <div className={styles.suggestions}>
          <h3>Trending Searches</h3>
          <div className={styles.tags}>
            <button>Oversized Tee</button>
            <button>Utility Pants</button>
            <button>Hoodies</button>
            <button>Headwear</button>
          </div>
        </div>
      </div>
    </div>
  );
}
