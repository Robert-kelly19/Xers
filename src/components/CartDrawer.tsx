'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from './CartContext';
import styles from './CartDrawer.module.css';
import { WHATSAPP_NUMBER } from '@/lib/config';
import { formatBaseXafAmount, formatPriceForCurrency, useCurrency } from '@/lib/currency';

export default function CartDrawer() {
  const { cartItems, cartTotal, isDrawerOpen, closeDrawer, updateQuantity, removeItem } = useCart();
  const { currencyCode, exchangeRate } = useCurrency();

  if (!isDrawerOpen) return null;

  const handleCheckout = () => {
    const items = cartItems
      .map((item) => `• ${item.name} (${item.size}, ${item.color}) x${item.quantity}`)
      .join('\n');
    const message = encodeURIComponent(`Hello,\n\nI would like to place an order.\n\nProducts:\n${items}\n\nTotal XAF:\n${formatBaseXafAmount(cartTotal)}\n\nCustomer Name:\nDelivery Address:`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <div className={styles.overlay} onClick={closeDrawer} />
      <div className={styles.drawer}>
        <div className={styles.header}>
          <h2>Your Cart</h2>
          <button className={styles.closeBtn} onClick={closeDrawer}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <div className={styles.content}>
          {cartItems.length === 0 ? (
            <div className={styles.emptyCart}>
              <p>Your cart is currently empty.</p>
              <button className="btn-primary" onClick={closeDrawer}>Continue Shopping</button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {cartItems.map((item) => (
                <div key={`${item.id}-${item.size}-${item.color}`} style={{ display: 'flex', gap: '0.75rem', borderBottom: '1px solid #eaeaea', paddingBottom: '0.75rem' }}>
                  <div style={{ position: 'relative', width: 80, height: 80, flexShrink: 0 }}>
                    <Image src={item.image} alt={item.name} fill style={{ objectFit: 'cover' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 600 }}>{item.name}</p>
                    <p style={{ color: '#666', fontSize: '0.85rem' }}>{item.size} • {item.color}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.4rem' }}>
                      <button onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}>+</button>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontWeight: 600 }}>{formatPriceForCurrency(item.price * item.quantity, currencyCode, exchangeRate)}</p>
                    <button style={{ marginTop: '0.5rem', textDecoration: 'underline' }} onClick={() => removeItem(item.id, item.size, item.color)}>Remove</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.subtotal}>
              <span>Subtotal</span>
              <span>{formatPriceForCurrency(cartTotal, currencyCode, exchangeRate)}</span>
            </div>
            <p className={styles.shippingText}>Shipping & taxes calculated at checkout</p>
            <Link href="/cart" onClick={closeDrawer} className="btn-primary" style={{ display: 'block', textAlign: 'center', marginBottom: '0.75rem' }}>View Cart</Link>
            <button className="btn-primary" style={{ width: '100%' }} onClick={handleCheckout}>Checkout via WhatsApp</button>
          </div>
        )}
      </div>
    </>
  );
}
