import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="wrap">
        <b>Oneal Prama</b>

        <div className="links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  );
}
