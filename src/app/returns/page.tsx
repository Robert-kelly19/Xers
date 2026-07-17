import Link from 'next/link';

export default function ReturnsPage() {
  return (
    <main style={{ padding: '120px 1.5rem 4rem', minHeight: '100vh' }}>
      <div style={{ maxWidth: '760px', margin: '0 auto' }}>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '1rem' }}>Returns & refunds</h1>
        <p style={{ color: '#666', lineHeight: 1.8, marginBottom: '1.5rem' }}>If your item arrives damaged or does not match the description, you can request a return within 14 days of delivery.</p>
        <p style={{ color: '#666', lineHeight: 1.8, marginBottom: '1.5rem' }}>Items must be unworn, unwashed, and returned with original tags where possible.</p>
        <Link href="/contact" style={{ textDecoration: 'underline' }}>Contact support</Link>
      </div>
    </main>
  );
}
