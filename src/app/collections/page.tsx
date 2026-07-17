import Image from 'next/image';
import Link from 'next/link';
import { collections } from '@/lib/products';
import styles from './page.module.css';

export default function CollectionsPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <p className={styles.eyebrow}>Collections</p>
          <h1>Explore the KWATA story</h1>
          <p className={styles.description}>
            Discover standout capsules shaped by music, culture, and premium streetwear essentials.
          </p>
        </div>
      </section>

      <section className={styles.gridSection}>
        <div className="container">
          <div className={styles.grid}>
            {collections.map((collection) => (
              <Link key={collection.slug} href={`/collections/${collection.slug}`} className={styles.card}>
                <div className={styles.imageWrap}>
                  <Image src={collection.image} alt={collection.title} fill style={{ objectFit: 'cover' }} />
                </div>
                <div className={styles.cardBody}>
                  <h2>{collection.title}</h2>
                  <p>{collection.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
