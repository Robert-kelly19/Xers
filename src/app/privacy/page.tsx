import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <main style={{ padding: '120px 1.5rem 4rem', minHeight: '100vh' }}>
      <div style={{ maxWidth: '760px', margin: '0 auto' }}>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '1rem' }}>Privacy policy</h1>
        <p style={{ color: '#666', lineHeight: 1.8, marginBottom: '1.5rem' }}>We use your information to process orders, improve your shopping experience, and communicate with you about products and offers.</p>
        <p style={{ color: '#666', lineHeight: 1.8, marginBottom: '1.5rem' }}>You may contact us at any time to request access to or deletion of your personal information.</p>
        <Link href="/contact" style={{ textDecoration: 'underline' }}>Contact us</Link>
      </div>
    </main>
  );
}
