import styles from './page.module.css';

export default function About() {
  return (
    <div className={styles.aboutPage}>
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <h1>OUR STORY</h1>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.grid}>
            <div className={styles.textBlock}>
              <h2>Mission</h2>
              <p>XERZ is a movement. We are dedicated to creating premium garments built for culture and identity. Our mission is to bridge the gap between luxury fashion and streetwear, providing high-quality pieces that empower individuals to express their true selves without compromise.</p>
            </div>
            <div className={styles.textBlock}>
              <h2>Vision</h2>
              <p>To become a globally recognized symbol of authenticity, where every piece tells a story of craftsmanship, dedication, and uncompromising style. We envision a community of fearless individuals united by a shared appreciation for design and culture.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.founderMessage}>
        <div className="container">
          <div className={styles.founderGrid}>
            <div className={styles.founderImage}></div>
            <div className={styles.founderText}>
              <h2>BUILT FOR THE FEARLESS</h2>
              <p>&quot;We started XERZ because we couldn&apos;t find what we were looking for: clothing that felt authentic to the streets but was constructed with the meticulous care of a luxury house. Every stitch, every fabric choice, every silhouette is intentional. This isn&apos;t just about clothes; it&apos;s about building a legacy.&quot;</p>
              <span className={styles.signature}>- Founder</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.valuesGrid}>
            <div className={styles.valueCard}>
              <h3>Craftsmanship</h3>
              <p>We source only the highest quality materials, working with skilled artisans to ensure every garment is built to last.</p>
            </div>
            <div className={styles.valueCard}>
              <h3>Community</h3>
              <p>Our brand is fueled by the people who wear it. We are dedicated to building a strong, inclusive community.</p>
            </div>
            <div className={styles.valueCard}>
              <h3>Identity</h3>
              <p>Clothing is an extension of who you are. We design pieces that allow our community to stand out and be recognized.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
