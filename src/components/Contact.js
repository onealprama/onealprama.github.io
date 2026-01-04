export default function Contact() {
  return (
    <section id="contact" className="fade-in">
      <h2>Contact</h2>

      <div className="card contact-box">
        <p>
          Jika Anda tertarik dengan profil saya atau ingin berdiskusi lebih lanjut,
          silakan hubungi saya melalui kontak berikut:
        </p>

        <div className="contact-info">
          <p><b>Email</b> — kalinggagaling4@gmail.com</p>
          <p><b>WhatsApp</b> — 082139428296</p>
        </div>

        <a
        href="https://wa.me/6282139428296"
        target="_blank"
        rel="noopener noreferrer"
        className="contact-link"
      >
        Hubungi Saya via WhatsApp
      </a>

      </div>
    </section>
  );
}
