import styles from './page.module.css';

export default function Terms() {
  return (
    <div className={styles.termsPage}>
      <div className={`container ${styles.container}`}>
        <h1>TERMS OF SERVICE</h1>
        
        <div className={styles.content}>
          <section>
            <h2>1. Introduction</h2>
            <p>Welcome to XERZ. By accessing our website and purchasing our products, you agree to be bound by these Terms of Service. Please read them carefully.</p>
          </section>

          <section>
            <h2>2. Intellectual Property</h2>
            <p>All content included on this site, such as text, graphics, logos, button icons, images, audio clips, digital downloads, data compilations, and software, is the property of XERZ or its content suppliers and protected by international copyright laws.</p>
          </section>

          <section>
            <h2>3. Product Information</h2>
            <p>We attempt to be as accurate as possible. However, we do not warrant that product descriptions or other content of this site is accurate, complete, reliable, current, or error-free. If a product offered by us itself is not as described, your sole remedy is to return it in unused condition.</p>
          </section>

          <section>
            <h2>4. Pricing</h2>
            <p>Except where noted otherwise, the List Price displayed for products on our website represents the full retail price listed on the product itself. Prices are subject to change without notice.</p>
          </section>

          <section>
            <h2>5. Limitation of Liability</h2>
            <p>XERZ will not be liable for any damages of any kind arising from the use of this site or from any information, content, materials, products, or services included on or otherwise made available to you through this site.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
