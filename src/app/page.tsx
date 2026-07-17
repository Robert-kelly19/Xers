import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

const featuredProducts = [
  { id: 1, name: 'Kwata Pikin T-Shirt', price: '10,000 XAF', image: '/images/kwatap_white.jpeg', hoverImage: '/images/kwatam_white.jpeg' },
  { id: 2, name: 'Kwata Pikin Hoodie', price: '20,000 XAF', image: '/images/hoodie_blackb.jpeg', hoverImage: '/images/hoodie_blackf.jpeg' },
  { id: 3, name: 'Face Cap', price: '5,000 XAF', image: '/images/cap.png', hoverImage: '/images/cap.png' },
];

const collections = [
  { slug: 'tshirts', title: 'T-Shirt Collection', image: '/images/kwatam_white.jpeg' },
  { slug: 'hoodies', title: 'Hoodie Collection', image: '/images/hoodie_whitef.jpeg' },
  { slug: 'caps', title: 'Cap Collection', image: '/images/cap.png' },
];

export default function Home() {
  return (
    <div className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.heroMedia}>
          <Image src="/images/hero.png" alt="Kwata Pikin featured collection" fill priority className={styles.heroImage} />
        </div>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <span className={styles.heroCollection}>KWATA PIKIN COLLECTION</span>
          <h1>KWATA PIKIN.</h1>
          <p>Child Of The Universe.</p>
          <div className={styles.heroButtons}>
            <Link href="/shop" className={styles.btnPrimaryLight}>Shop The Drop</Link>
            <Link href="#" className={styles.btnSecondaryLight}>Join Community</Link>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`container ${styles.sectionHeader}`}>
          <h2>Latest Drop</h2>
          <Link href="/shop" className={styles.viewAll}>View All</Link>
        </div>
        <div className={`container ${styles.productGrid}`}>
          {featuredProducts.map((product, index) => (
            <Link href={`/product/${product.id}`} key={product.id} className={styles.productCard}>
              <div className={styles.productImage}>
                <Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className={styles.imgPrimary} priority={index === 0} />
                <Image src={product.hoverImage} alt={`${product.name} alternate view`} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className={styles.imgHover} />
                <button className={styles.quickAdd}>Quick Add - {product.price}</button>
              </div>
              <div className={styles.productInfo}>
                <h3>{product.name}</h3>
                <span className={styles.price}>{product.price}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.promoBanner}>
        <h2>BUY 3 ITEMS<br />GET A TEE FREE</h2>
        <p>Automatically applied at checkout. Valid for a limited time only.</p>
        <Link href="/shop" className="btn-secondary" style={{ borderColor: 'white', color: 'white' }}>Shop Now</Link>
      </section>

      <section className={styles.section}>
        <div className={`container ${styles.sectionHeader}`}>
          <h2>Collections</h2>
        </div>
        <div className={`container ${styles.collectionGrid}`}>
          {collections.map((collection) => (
            <Link key={collection.slug} href={`/collections/${collection.slug}`} className={styles.collectionCard}>
              <Image src={collection.image} alt={collection.title} fill sizes="(max-width: 768px) 100vw, 50vw" />
              <div className={styles.collectionCardOverlay}></div>
              <div className={styles.collectionCardContent}>
                <h3>{collection.title}</h3>
                <span className={styles.viewAll}>Explore</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.newsletter}>
        <h2>Join Our Community</h2>
        <p>Join the kwata pikin movement to get early access to new collections.</p>
        <form className={styles.newsletterForm}>
        </form>
        <div className={styles.whatsappLink}>
          <a href="https://chat.whatsapp.com/J1g0k5y6J8F7G9H2" target="_blank" rel="noopener noreferrer">Join Our Whatsapp Community</a>
        </div>
      </section>
    </div>
  );
}
