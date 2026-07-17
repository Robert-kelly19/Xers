import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';
import { products } from '@/lib/products';

export default function Shop() {
  return (
    <div className={styles.shopPage}>
      <div className="container">
        <div className={styles.header}>
          <h1>SHOP</h1>
          <p>The Complete Collection</p>
        </div>

        <div className={styles.toolbar}>
          <div className={styles.filters}>
            <select className={styles.filterSelect}>
              <option>Category: All</option>
              <option>Tops</option>
              <option>Bottoms</option>
              <option>Outerwear</option>
              <option>Accessories</option>
            </select>
            <select className={styles.filterSelect}>
              <option>Sort by: Featured</option>
              <option>Newest</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>
          <div className={styles.productCount}>{products.length} Products</div>
        </div>

        <div className={styles.grid}>
          {products.map((product) => (
            <Link href={`/product/${product.slug}`} key={product.id} className={styles.productCard}>
              <div className={styles.productImage}>
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className={styles.imgPrimary}
                />
                <Image
                  src={product.images[1] ?? product.images[0]}
                  alt={`${product.name} alternate view`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className={styles.imgHover}
                />
                <span className={styles.quickAdd}>Quick Add - {product.price.toLocaleString()} XAF</span>
              </div>
              <div className={styles.productInfo}>
                <h3>{product.name}</h3>
                <span className={styles.price}>{product.price.toLocaleString()} XAF</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
