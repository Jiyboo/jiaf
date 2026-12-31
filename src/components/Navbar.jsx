
import {
  Heart,
  ArrowUpRight,
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";

function Navbar({
  menuOpen,
  scrollTo,
  toggleMenu,
  theme,
  toggleTheme,
}) {
  const navigation = [
    { label: "Home", target: "home" },
    { label: "Our Universe", target: "universe" },
    { label: "Memories", target: "memories" },
    { label: "Love Note", target: "message" },
  ];

  const isDark = theme === "dark";

  return (
    <nav className="navbar">
      {/* BRAND */}
      <a className="brand" href="#home">
        <span className="brand-icon">
          <Heart size={17} fill="currentColor" />
        </span>

        <span>
          JIAF<span className="brand-dot">.</span>
        </span>
      </a>

      {/* NAVIGATION */}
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

      {/* ACTIONS */}
      <div className="nav-actions">

        {/* THEME TOGGLE */}
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={
            isDark ? "Switch to light mode" : "Switch to dark mode"
          }
          title={
            isDark ? "Switch to Light Mode" : "Switch to Dark Mode"
          }
          aria-pressed={isDark}
        >
          <span className="theme-icon-wrapper">
            {isDark ? (
              <Sun size={19} strokeWidth={1.8} />
            ) : (
              <Moon size={19} strokeWidth={1.8} />
            )}
          </span>
        </button>

        {/* MOBILE MENU */}
        <button
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* CTA */}
        <button
          className="nav-cta"
          onClick={() => scrollTo("memories")}
        >
          Explore Us <ArrowUpRight size={15} />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
