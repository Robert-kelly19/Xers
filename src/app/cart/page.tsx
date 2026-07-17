'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/components/CartContext';
import { WHATSAPP_NUMBER } from '@/lib/config';
import { formatBaseXafAmount, formatPriceForCurrency, useCurrency } from '@/lib/currency';

export default function CartPage() {
  const { cartItems, cartTotal, updateQuantity, removeItem, clearCart } = useCart();
  const { currencyCode, exchangeRate } = useCurrency();

  const handleCheckout = () => {
    const items = cartItems
      .map((item) => `• ${item.name} (${item.size}, ${item.color}) x${item.quantity}`)
      .join('\n');
    const message = encodeURIComponent(`Hello,\n\nI would like to place an order.\n\nProducts:\n${items}\n\nTotal XAF:\n${formatBaseXafAmount(cartTotal)}\n\nCustomer Name:\nDelivery Address:`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <main style={{ padding: '140px 1.5rem 4rem', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <p style={{ textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Cart</p>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)' }}>Your bag</h1>
          </div>
          {cartItems.length > 0 && (
            <button onClick={clearCart} style={{ textDecoration: 'underline' }}>Clear cart</button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <div style={{ border: '1px solid #eaeaea', padding: '2rem', textAlign: 'center' }}>
            <p>Your cart is empty.</p>
            <Link href="/shop" style={{ display: 'inline-block', marginTop: '1rem', textDecoration: 'underline' }}>Continue shopping</Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '2fr 1fr' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {cartItems.map((item) => (
                <div key={`${item.id}-${item.size}-${item.color}`} style={{ display: 'grid', gridTemplateColumns: '100px 1fr auto', gap: '1rem', border: '1px solid #eaeaea', padding: '1rem' }}>
                  <div style={{ position: 'relative', aspectRatio: '1 / 1' }}>
                    <Image src={item.image} alt={item.name} fill style={{ objectFit: 'cover' }} />
                  </div>
                  <div>
                    <h2 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{item.name}</h2>
                    <p style={{ color: '#666', fontSize: '0.9rem' }}>Size: {item.size}</p>
                    <p style={{ color: '#666', fontSize: '0.9rem' }}>Color: {item.color}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.75rem' }}>
                      <button onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}>+</button>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontWeight: 600 }}>{formatPriceForCurrency(item.price * item.quantity, currencyCode, exchangeRate)}</p>
                    <button onClick={() => removeItem(item.id, item.size, item.color)} style={{ marginTop: '0.75rem', textDecoration: 'underline' }}>Remove</button>
                  </div>
                </div>
              ))}
            </div>

            <aside style={{ border: '1px solid #eaeaea', padding: '1.5rem', height: 'fit-content' }}>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Summary</h2>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span>Subtotal</span>
                <span>{formatPriceForCurrency(cartTotal, currencyCode, exchangeRate)}</span>
              </div>
              <button onClick={handleCheckout} className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Checkout via WhatsApp</button>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
