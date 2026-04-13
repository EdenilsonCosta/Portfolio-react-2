import './Contact.css';

function Contact() {
  return (
    <section id="contato" className="contact">
      <h2>Contato</h2>

      <p>Entre em contato comigo:</p>

      <div className="contact-buttons">
        <a
          href="https://t.me/costa_PI"
          target="_blank"
          rel="noopener noreferrer"
        >
          Telegram
        </a>
      </div>
    </section>
  );
}

export default Contact;