export default function Skills() {
  return (
    <section id="skills" className="fade-in">
      <h2>Skills</h2>

      <div className="skill-group card">
        <b>Core Skills</b>
        <div className="tags">
          <span className="tag">Sensor Integration</span>
          <span className="tag blue">IoT Monitoring</span>
          <span className="tag green">Networking</span>
          <span className="tag orange">Microcontroller</span>
        </div>
      </div>

      <div className="skill-group card">
        <b>Technical Tools</b>
        <div className="tags">
          <span className="tag">ESP8266, ESP32</span>
          <span className="tag">Arduino IDE</span>
          <span className="tag">HTML, CSS, React, JS</span>
          <span className="tag">VS Code</span>
        </div>
      </div>
    </section>
  );
}
