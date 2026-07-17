'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useCart } from '@/components/CartContext';
import { WHATSAPP_NUMBER } from '@/lib/config';
import { getProductById } from '@/lib/products';
import { formatBaseXafAmount, formatPriceForCurrency, useCurrency } from '@/lib/currency';
import styles from './page.module.css';

export default function ProductDetails({ params }: { params: { id: string } }) {
  const { addToCart, removeProduct, hasProduct } = useCart();
  const { currencyCode, exchangeRate } = useCurrency();
  const product = getProductById(params.id);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);

  const inCart = product ? hasProduct(product.id) : false;

  useEffect(() => {
    if (!product) return;
    setSelectedSize(product.sizes[0] ?? '');
    setSelectedColor(product.colors[0]?.name ?? '');
    setSelectedImage(0);
  }, [product]);

  if (!product) {
    return (
      <div className={styles.pdpPage}>
        <div className="container" style={{ padding: '4rem 1.5rem' }}>
          <h1>Product not found</h1>
          <p style={{ marginTop: '1rem', color: '#666' }}>The requested item is unavailable right now.</p>
          <Link href="/shop" className={styles.backLink}>Back to shop</Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) return;
    addToCart({
      id: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      size: selectedSize,
      color: selectedColor,
    });
  };

  const handlePrimaryAction = () => {
    if (inCart) {
      removeProduct(product.id);
      return;
    }

    handleAddToCart();
  };

  const handleBuyNow = () => {
    if (!selectedSize || !selectedColor) return;
    handleAddToCart();
    const message = encodeURIComponent(
      `Hello,\n\nI would like to buy the ${product.name} in ${selectedSize} / ${selectedColor}.\n\nBase XAF Price: ${formatBaseXafAmount(product.price)}\n\nTotal XAF Price: ${formatBaseXafAmount(product.price)}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className={styles.pdpPage}>
      <div className={`container ${styles.container}`}>
        <div className={styles.gallery}>
          <div className={styles.mainImage}>
            <Image src={product.images[selectedImage]} alt={product.name} fill sizes="(max-width: 1024px) 100vw, 50vw" style={{ objectFit: 'cover' }} />
          </div>
          <div className={styles.thumbnails}>
            {product.images.map((image, index) => (
              <button key={image} type="button" className={styles.thumbnail} onClick={() => setSelectedImage(index)}>
                <Image src={image} alt={`${product.name} view ${index + 1}`} fill sizes="120px" style={{ objectFit: 'cover' }} />
              </button>
            ))}
          </div>
        </div>

        <div className={styles.info}>
          <div className={styles.header}>
            <h1>{product.name}</h1>
            <span className={styles.price}>{formatPriceForCurrency(product.price, currencyCode, exchangeRate)}</span>
          </div>

          <p className={styles.description}>{product.description}</p>

          <div className={styles.variants}>
            <div className={styles.variantLabel}>
              <span>Size</span>
              <span className={styles.sizeGuide}>Size Guide</span>
            </div>
            <div className={styles.sizeOptions}>
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`${styles.sizeOption} ${selectedSize === size ? styles.selected : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
            <div className={styles.variantLabel}>
              <span>Color</span>
            </div>
            <div className={styles.colorOptions}>
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  className={`${styles.colorOption} ${selectedColor === color.name ? styles.selected : ''}`}
                  onClick={() => setSelectedColor(color.name)}
                >
                  <span className={styles.colorSwatch} style={{ backgroundColor: color.hex }} />
                  <span>{color.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.actions}>
            <button className={styles.addBtn} type="button" onClick={handlePrimaryAction}>
              {inCart ? 'Remove From Cart' : 'Add To Cart'}
            </button>
            <button className={styles.buyBtn} type="button" onClick={handleBuyNow}>
              Buy it Now
            </button>
          </div>

          <div className={styles.accordions}>
            <div className={styles.accordionItem}>
              <button className={styles.accordionHeader} type="button">
                <span>Details</span>
                <span>+</span>
              </button>
              <div className={styles.accordionContent}>Premium cotton, intentionally oversized fit, and a refined finish for premium everyday style.</div>
            </div>
            <div className={styles.accordionItem}>
              <button className={styles.accordionHeader} type="button">
                <span>Shipping</span>
                <span>+</span>
              </button>
              <div className={styles.accordionContent}>Shipping costs are confirmed based on your location before payment is finalized.</div>
            </div>
            <div className={styles.accordionItem}>
              <button className={styles.accordionHeader} type="button">
                <span>Care Instructions</span>
                <span>+</span>
              </button>
              <div className={styles.accordionContent}>Machine wash cold, inside out, and air dry to preserve the print and fabric texture.</div>
            </div>
          </div>

          <Link href="/shop" className={styles.backLink}>Back to shop</Link>
        </div>
      </div>
    </div>
  );
}
