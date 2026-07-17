import Link from 'next/link';

export default function ShippingPage() {
  return (
    <main style={{ padding: '120px 1.5rem 4rem', minHeight: '100vh' }}>
      <div style={{ maxWidth: '760px', margin: '0 auto' }}>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '1rem' }}>Shipping policy</h1>
        <p style={{ color: '#666', lineHeight: 1.8, marginBottom: '1.5rem' }}>Orders are processed within 1-2 business days and shipped with trusted courier partners for reliable delivery.</p>
        <p style={{ color: '#666', lineHeight: 1.8, marginBottom: '1.5rem' }}>Domestic delivery typically takes 3-5 business days. International orders may take a little longer depending on customs.</p>
        <Link href="/contact" style={{ textDecoration: 'underline' }}>Need help? Contact us</Link>
      </div>
    </main>
  );
}
