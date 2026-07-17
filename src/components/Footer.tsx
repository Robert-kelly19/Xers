import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerInner}`}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <h2>KWATA PIKIN</h2>
            <p>Premium garments built for culture and identity.for everyone.</p>
          </div>
          
          <div className={styles.links}>
            <h3>Shop</h3>
            <ul>
              <li><Link href="/new-arrivals">New Arrivals</Link></li>
              <li><Link href="/shop">All Products</Link></li>
              <li><Link href="/collections">Collections</Link></li>
            </ul>
          </div>

          <div className={styles.links}>
            <h3>Support</h3>
            <ul>
              <li><Link href="/contact">Contact Us</Link></li>
              <li><Link href="/shipping">Shipping Policy</Link></li>
              <li><Link href="/returns">Returns & Refunds</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
            </ul>
          </div>

          <div className={styles.links}>
            <h3>Legal</h3>
            <ul>
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} KWATA music. All rights reserved.</p>
          <div className={styles.socials}>
            <a href="https://www.instagram.com/kwatamusicinc?igsh=MTR4NXN3eXo5a3cyNg==" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.tiktok.com/@micmonsta_official?_r=1&_t=ZS-986jXCVd6vt" target="_blank" rel="noreferrer">TikTok</a>
            <a href="https://www.facebook.com/share/1DSYNVyyVc/?mibextid=wwXIfr" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://x.com/iamMicMonsta?fbclid=IwY2xjawTG9pBleHRuA2FlbQIxMABicmlkETE0UWtZM0Uxb212Rm1KWlM1c3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHkDcIieht3zaTlzIQrW37yU2I7uAZBWRLYr2iA8bHWUyUVxte-3HH3qrqhBj_aem_3EsOMmsYhtcx-Hr2cFIr6g" target="_blank" rel="noopener noreferrer">X</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
