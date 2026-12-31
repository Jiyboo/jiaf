
import {
  Heart,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

function Navbar({ menuOpen, scrollTo, toggleMenu }) {
  const navigation = [
    { label: "Home", target: "home" },
    { label: "Our Universe", target: "universe" },
    { label: "Memories", target: "memories" },
    { label: "Love Note", target: "message" },
  ];

  return (
    <nav className="navbar">
      <a className="brand" href="#home">
        <span className="brand-icon">
          <Heart size={17} fill="currentColor" />
        </span>

        <span>
          JIAF<span className="brand-dot">.</span>
        </span>
      </a>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        {navigation.map((item) => (
          <button
            key={item.target}
            onClick={() => scrollTo(item.target)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <button
        className="menu-toggle"
        onClick={toggleMenu}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <button
        className="nav-cta"
        onClick={() => scrollTo("memories")}
      >
        Explore Us <ArrowUpRight size={15} />
      </button>
    </nav>
  );
}

export default Navbar;
