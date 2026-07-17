import Link from 'next/link';

export default function FaqPage() {
  return (
    <main style={{ padding: '120px 1.5rem 4rem', minHeight: '100vh' }}>
      <div style={{ maxWidth: '760px', margin: '0 auto' }}>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '1rem' }}>Frequently asked questions</h1>
        <p style={{ color: '#666', lineHeight: 1.8, marginBottom: '1.5rem' }}>Need help with sizing, shipping, or order updates? The answers below will get you started.</p>
        <ul style={{ color: '#666', lineHeight: 1.8, paddingLeft: '1.2rem' }}>
          <li>Most products are true to size, but check specific product details for fit guidance.</li>
          <li>Shipping updates are sent by email once your order is processed.</li>
          <li>For custom questions, reach us through the contact page.</li>
        </ul>
        <Link href="/contact" style={{ display: 'inline-block', marginTop: '1.5rem', textDecoration: 'underline' }}>Contact us</Link>
      </div>
    </main>
  );
}
