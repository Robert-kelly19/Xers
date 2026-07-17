'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import styles from './page.module.css';
import { products } from '@/lib/products';
import { formatPriceForCurrency, useCurrency } from '@/lib/currency';

const collectionLabels: Record<string, string> = {
  tshirts: 'T-Shirts',
  hoodies: 'Hoodies',
  caps: 'Caps',
};

function ShopProductCard({ product }: { product: (typeof products)[number] }) {
  const [activeImage, setActiveImage] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const cardRef = useRef<HTMLDivElement>(null);
  const { currencyCode, exchangeRate } = useCurrency();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const media = window.matchMedia('(max-width: 768px)');
    const handleResize = () => setIsMobile(media.matches);
    handleResize();
    media.addEventListener('change', handleResize);
    return () => media.removeEventListener('change', handleResize);
  }, []);

  useEffect(() => {
    if (!isMobile || product.images.length <= 1) return;

    const node = cardRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isMobile, product.images.length]);

  useEffect(() => {
    if (!isMobile || !isVisible || product.images.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % product.images.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [isMobile, isVisible, product.images.length]);

  return (
    <div ref={cardRef} className={styles.productCard}>
      <div className={styles.productImage}>
        {isMobile ? (
          <div className={styles.sliderTrack} style={{ transform: `translateX(-${activeImage * 100}%)` }}>
            {product.images.map((image) => (
              <div key={image} className={styles.slidePanel}>
                <Image src={image} alt={product.name} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" className={styles.slideImage} />
              </div>
            ))}
          </div>
        ) : (
          <>
            <Image src={product.images[0]} alt={product.name} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" className={styles.imgPrimary} />
            <Image src={product.images[1] ?? product.images[0]} alt={`${product.name} alternate view`} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" className={styles.imgHover} />
          </>
        )}
        <span className={styles.quickAdd}>Quick Add - {formatPriceForCurrency(product.price, currencyCode, exchangeRate)}</span>
      </div>
      <div className={styles.productInfo}>
        <h3>{product.name}</h3>
        <span className={styles.price}>{formatPriceForCurrency(product.price, currencyCode, exchangeRate)}</span>
      </div>
    </div>
  );
}

export default function Shop() {
  const [selectedCollection, setSelectedCollection] = useState('all');
  const [selectedSort, setSelectedSort] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => {
    return products.reduce<Array<{ value: string; label: string }>>((acc, product) => {
      const existing = acc.find((entry) => entry.value === product.collection);
      if (!existing) {
        acc.push({ value: product.collection, label: collectionLabels[product.collection] ?? product.collection });
      }
      return acc;
    }, []);
  }, []);

  const visibleProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesCollection = selectedCollection === 'all' || product.collection === selectedCollection;
      const matchesSearch =
        normalizedQuery.length === 0 ||
        [product.name, product.description, collectionLabels[product.collection] ?? product.collection].some((field) =>
          field.toLowerCase().includes(normalizedQuery)
        );

      return matchesCollection && matchesSearch;
    });

    return [...filtered].sort((left, right) => {
      switch (selectedSort) {
        case 'newest':
          return right.id - left.id;
        case 'price-low-high':
          return left.price - right.price;
        case 'price-high-low':
          return right.price - left.price;
        case 'a-z':
          return left.name.localeCompare(right.name);
        case 'z-a':
          return right.name.localeCompare(left.name);
        default:
          return left.id - right.id;
      }
    });
  }, [searchQuery, selectedCollection, selectedSort]);

  const categoryCounts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const baseProducts = products.filter((product) => {
      const matchesSearch =
        normalizedQuery.length === 0 ||
        [product.name, product.description, collectionLabels[product.collection] ?? product.collection].some((field) =>
          field.toLowerCase().includes(normalizedQuery)
        );

      return matchesSearch;
    });

    return categories.map((category) => ({
      ...category,
      count: baseProducts.filter((product) => product.collection === category.value).length,
    }));
  }, [categories, searchQuery]);

  return (
    <div className={styles.shopPage}>
      <div className="container">
        <div className={styles.header}>
          <h1>SHOP</h1>
          <p>The Complete Collection</p>
        </div>

        <div className={styles.toolbar}>
          <div className={styles.filters}>
            <select className={styles.filterSelect} value={selectedCollection} onChange={(event) => setSelectedCollection(event.target.value)}>
              <option value="all">Category: All ({products.length})</option>
              {categoryCounts.map((category) => (
                <option key={category.value} value={category.value}>
                  {category.label} ({category.count})
                </option>
              ))}
            </select>
            <select className={styles.filterSelect} value={selectedSort} onChange={(event) => setSelectedSort(event.target.value)}>
              <option value="featured">Sort by: Featured</option>
              <option value="newest">Newest</option>
              <option value="price-low-high">Price: Low to High</option>
              <option value="price-high-low">Price: High to Low</option>
              <option value="a-z">A-Z</option>
              <option value="z-a">Z-A</option>
            </select>
          </div>
          <div className={styles.rightToolbar}>
            <input
              className={styles.searchInput}
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search products"
              aria-label="Search products"
            />
            <div className={styles.productCount}>
              {visibleProducts.length} {visibleProducts.length === 1 ? 'Product' : 'Products'}
            </div>
          </div>
        </div>

        {visibleProducts.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No products found</p>
            <button
              type="button"
              className={styles.clearFilters}
              onClick={() => {
                setSelectedCollection('all');
                setSelectedSort('featured');
                setSearchQuery('');
              }}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className={styles.grid}>
            {visibleProducts.map((product) => (
              <Link href={`/product/${product.slug}`} key={product.id} className={styles.productCardLink}>
                <ShopProductCard product={product} />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
