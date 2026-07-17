'use client';

import Image from 'next/image';
import Link from 'next/link';
import { formatPriceForCurrency, useCurrency } from '@/lib/currency';
import { collections, getProductsByCollection } from '@/lib/products';

export default function CollectionDetailPage({ params }: { params: { slug: string } }) {
  const { currencyCode, exchangeRate } = useCurrency();
  const collection = collections.find((item) => item.slug === params.slug);
  const collectionProducts = collection ? getProductsByCollection(collection.slug) : [];

  if (!collection) {
    return (
      <main style={{ padding: '120px 1.5rem 4rem', minHeight: '100vh', textAlign: 'center' }}>
        <h1>Collection not found</h1>
        <p style={{ marginTop: '1rem' }}>The selected collection is unavailable right now.</p>
        <Link href="/collections" style={{ display: 'inline-block', marginTop: '1.5rem', textDecoration: 'underline' }}>Back to collections</Link>
      </main>
    );
  }

  return (
    <main style={{ padding: '120px 1.5rem 4rem', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gap: '2rem' }}>
        <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', alignItems: 'center' }}>
          <div style={{ position: 'relative', aspectRatio: '4 / 5', borderRadius: '24px', overflow: 'hidden' }}>
            <Image src={collection.image} alt={collection.title} fill style={{ objectFit: 'cover' }} />
          </div>
          <div>
            <p style={{ textTransform: 'uppercase', letterSpacing: '0.25em', fontSize: '0.8rem', marginBottom: '0.75rem' }}>Featured collection</p>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '1rem' }}>{collection.title}</h1>
            <p style={{ color: '#666', lineHeight: 1.8, marginBottom: '1.5rem' }}>{collection.description}</p>
            <p style={{ marginBottom: '1.5rem', color: '#666' }}>{collectionProducts.length} pieces in this capsule.</p>
            <Link href="/shop" style={{ display: 'inline-block', padding: '0.9rem 1.4rem', background: '#111', color: '#fff', textDecoration: 'none', borderRadius: '999px' }}>Shop this collection</Link>
          </div>
        </div>

        <div style={{ display: 'grid', gap: '1.25rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
          {collectionProducts.map((product) => (
            <Link key={product.id} href={`/product/${product.slug}`} style={{ textDecoration: 'none', color: 'inherit', border: '1px solid #eaeaea', borderRadius: '20px', padding: '1rem' }}>
              <div style={{ position: 'relative', aspectRatio: '1 / 1', marginBottom: '0.75rem' }}>
                <Image src={product.images[0]} alt={product.name} fill style={{ objectFit: 'cover', borderRadius: '12px' }} />
              </div>
              <h2 style={{ fontSize: '1rem', marginBottom: '0.35rem' }}>{product.name}</h2>
              <p style={{ color: '#666', fontSize: '0.95rem' }}>{formatPriceForCurrency(product.price, currencyCode, exchangeRate)}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
