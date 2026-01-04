import "./hero.css";

export default function Hero() {
  return (
    <header className="hero">
      <div className="container">

        <h1 className="title">
          Oneal Prama
        </h1>

        <p className="role">
          IoT & Networking Enthusiast
        </p>

        <p className="desc">
          Fokus pada pengembangan sistem monitoring IoT, troubleshooting jaringan,
          dan implementasi solusi teknologi yang efektif, terstruktur, dan mudah dikembangkan.
        </p>

        <div className="actions">
          <a href="#projects" className="btn-primary">
            Lihat Project
          </a>

          <a href="#contact" className="btn-secondary">
            Kontak Saya
          </a>
        </div>
      </div>
    </header>
  );
}
