import Image from 'next/image';
import Link from 'next/link';

const arrivals = [
  { name: 'Signature Tee', price: '12,000 XAF', image: '/images/kwatap_pink.jpeg' },
  { name: 'Shell Hoodie', price: '24,000 XAF', image: '/images/hoodie_blackf.jpeg' },
];

export default function NewArrivalsPage() {
  return (
    <main style={{ padding: '120px 1.5rem 4rem', minHeight: '100vh', background: '#f7f5f2' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p style={{ textTransform: 'uppercase', letterSpacing: '0.25em', fontSize: '0.8rem', marginBottom: '0.75rem' }}>New Arrivals</p>
          <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)', marginBottom: '1rem' }}>Fresh pieces, just landed</h1>
          <p style={{ maxWidth: '720px', margin: '0 auto', color: '#666' }}>Browse the latest additions to the wardrobe, designed for daily wear and elevated impact.</p>
        </div>

        <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
          {arrivals.map((item) => (
            <div key={item.name} style={{ background: '#fff', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 16px 36px rgba(0,0,0,0.08)' }}>
              <div style={{ position: 'relative', aspectRatio: '3 / 4' }}>
                <Image src={item.image} alt={item.name} fill style={{ objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '1.25rem' }}>
                <h2 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{item.name}</h2>
                <p style={{ color: '#666', marginBottom: '1rem' }}>{item.price}</p>
                <Link href="/shop" style={{ textDecoration: 'underline' }}>View product</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
