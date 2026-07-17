import styles from './page.module.css';

export default function Contact() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const emailAddress = process.env.NEXT_PUBLIC_EMAIL_ADDRESS;
  return (
    <div className={styles.contactPage}>
      <section className={styles.hero}>
        <h1>GET IN TOUCH</h1>
      </section>

      <section className={styles.section}>
        <div className={`container ${styles.container}`}>
          <div className={styles.formSection}>
            <h2>Send a Message</h2>
            <form className={styles.form}>
              <div className={styles.formGroup}>
                <label>Name</label>
                <input type="text" placeholder="John Doe" />
              </div>
              <div className={styles.formGroup}>
                <label>Email</label>
                <input type="email" placeholder="john@example.com" />
              </div>
              <div className={styles.formGroup}>
                <label>Phone (Optional)</label>
                <input type="tel" placeholder="+1 234 567 8900" />
              </div>
              <div className={styles.formGroup}>
                <label>Message</label>
                <textarea rows={5} placeholder="How can we help you?"></textarea>
              </div>
              <button type="button" className="btn-primary">Submit Inquiry</button>
            </form>
          </div>

          <div className={styles.infoSection}>
            <h2>Contact Information</h2>
            <div className={styles.infoBlock}>
              <h3>Customer Support</h3>
              <p>Email: {emailAddress}</p>
              <p>Phone: {whatsappNumber}</p>
              <p>WhatsApp: {whatsappNumber}</p>
            </div>
            
            <div className={styles.infoBlock}>
              <h3>Headquarters</h3>
              <p>New Town, Limbe</p>
              <p>South West Region</p>
              <p>Cameroon</p>
            </div>

            <div className={styles.infoBlock}>
              <h3>Business Hours</h3>
              <p>Monday - Friday: 9am - 6pm EST</p>
              <p>Saturday - Sunday: Closed</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
