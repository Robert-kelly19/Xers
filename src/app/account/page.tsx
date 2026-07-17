import Link from 'next/link';

export default function AccountPage() {
  return (
    <main style={{ padding: '120px 1.5rem 4rem', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ maxWidth: '560px', width: '100%', textAlign: 'center', background: '#fff', padding: '2.5rem', borderRadius: '24px', boxShadow: '0 20px 40px rgba(0,0,0,0.08)' }}>
        <p style={{ textTransform: 'uppercase', letterSpacing: '0.25em', fontSize: '0.8rem', marginBottom: '0.75rem' }}>Account</p>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '1rem' }}>Welcome back</h1>
        <p style={{ color: '#666', lineHeight: 1.8, marginBottom: '1.5rem' }}>Sign in to manage orders, favorites, and your saved preferences.</p>
        <Link href="/shop" style={{ display: 'inline-block', padding: '0.9rem 1.4rem', background: '#111', color: '#fff', textDecoration: 'none', borderRadius: '999px' }}>Continue shopping</Link>
      </div>
    </main>
  );
}
