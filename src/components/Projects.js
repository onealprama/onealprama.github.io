export default function Projects() {
  return (
    <section id="projects" className="fade-in">
      <h2>Projects</h2>

      <div className="grid">

        <div className="card">
          <b>Monitoring Nutrisi Hidroponik IoT</b>
          <p>
            Sistem monitoring nilai TDS dan kondisi larutan nutrisi pada tanaman hidroponik
            berbasis mikrokontroler dan pembacaan sensor secara realtime.
          </p>
          <div className="tags">
            <span className="tag">ESP8266</span>
            <span className="tag">Sensor TDS</span>
            <span className="tag">IoT Monitoring</span>
          </div>
        </div>

        <div className="card">
          <b>Dashboard Monitoring Sensor</b>
          <p>
            Tampilan dashboard sederhana untuk menampilkan data sensor IoT
            dengan antarmuka ringan dan mudah dibaca.
          </p>
          <div className="tags">
            <span className="tag">HTML</span>
            <span className="tag">CSS</span>
            <span className="tag">Web Display</span>
          </div>
        </div>

        {/* --- Project Tugas Akhir D3 --- */}
        <div className="card">
          <b>Sistem Otomatisasi Lift Berdasarkan Jumlah Orang</b>
          <p>
            Proyek tugas akhir D3 berupa sistem otomatisasi lift yang dapat mendeteksi jumlah
            orang dan beban di dalam lift menggunakan sensor load cell dan webcam,
            untuk memastikan kapasitas tidak melebihi batas keamanan.
          </p>

          <div className="tags">
            <span className="tag">ESP32</span>
            <span className="tag">Load Cell</span>
            <span className="tag">Webcam</span>
            <span className="tag">Automation</span>
          </div>

          <div
            style={{
              marginTop: "12px",
              display: "flex",
              gap: "8px",
              flexWrap: "wrap"
            }}
          >

            {/* Open PDF in New Tab */}
            <a
              href={process.env.PUBLIC_URL + "/files/TA d3.pdf"}
              target="_blank"
              rel="noopener noreferrer"
              className="project-btn"
            >
              📄 Open Report (PDF)
            </a>

            {/* YouTube Detail */}
            <a
              href="https://www.youtube.com/watch?v=BV2FA56xR_k&t=40s"
              target="_blank"
              rel="noopener noreferrer"
              className="project-btn secondary"
            >
              🎥 See Detail (YouTube)
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
