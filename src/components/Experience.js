export default function Experience() {
  return (
    <section id="experience" className="fade-in">
      <h2>Experience</h2>

      <div className="timeline">

        <div className="timeline-item">
          <div className="dot"></div>
          <div className="content card">
            <b>Field Network Support — Internship</b>
            <p>
              Membantu proses instalasi jaringan internet, konfigurasi router,
              penanganan gangguan koneksi, serta maintenance jaringan pelanggan.
            </p>
            <small>2024 • PT Arsenet — Jember</small>
          </div>
        </div>

        <div className="timeline-item">
          <div className="dot"></div>
          <div className="content card">
            <b>IoT Mini Project — Monitoring Sensor</b>
            <p>
              Pengembangan sistem pembacaan nilai sensor berbasis mikrokontroler
              dengan tampilan dashboard monitoring sederhana.
            </p>
            <small>Project Akademik</small>
          </div>
        </div>

      </div>
    </section>
  );
}
