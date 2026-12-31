import { useEffect, useState } from "react";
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
  const [activeSection, setActiveSection] = useState("home");

  const navigation = [
    { label: "Home", target: "home" },
    { label: "Our Journey", target: "our-journey" },
    { label: "Our Universe", target: "universe" },
    { label: "Memories", target: "memories" },
    { label: "Love Note", target: "message" },
  ];

  const isDark = theme === "dark";

  // Deteksi section yang sedang terlihat
  useEffect(() => {
    const handleScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;

      let current = "home";

      navigation.forEach((item) => {
        const section = document.getElementById(item.target);

        if (section && section.offsetTop <= marker) {
          current = item.target;
        }
      });

      setActiveSection(current);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const handleNavigation = (target) => {
    scrollTo(target);

    if (menuOpen) {
      toggleMenu();
    }
  };

  return (
    <nav className={`navbar ${menuOpen ? "navbar-menu-open" : ""}`}>
      {/* BRAND */}
      <button
        className="brand"
        onClick={() => handleNavigation("home")}
        aria-label="Go to Home"
      >
        <span className="brand-icon">
          <Heart size={17} fill="currentColor" />
        </span>

        <span className="brand-name">
          JIAF<span className="brand-dot">.</span>
        </span>
      </button>

      {/* NAVIGATION */}
      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        {navigation.map((item) => {
          const isActive = activeSection === item.target;

          return (
            <button
              key={item.target}
              className={`nav-link ${isActive ? "active" : ""}`}
              onClick={() => handleNavigation(item.target)}
              aria-current={isActive ? "page" : undefined}
            >
              <span>{item.label}</span>
              <span className="nav-link-indicator" />
            </button>
          );
        })}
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
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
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

        {/* CTA */}
        <button
          className="nav-cta"
          onClick={() => handleNavigation("memories")}
        >
          <span>Explore Us</span>
          <ArrowUpRight size={15} />
        </button>

        {/* MOBILE MENU */}
        <button
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;