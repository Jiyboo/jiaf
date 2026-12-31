
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Heart,
  ArrowUpRight,
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";

const NAVIGATION = [
  { label: "Home", target: "home" },
  { label: "Our Journey", target: "our-journey" },
  { label: "Our Universe", target: "universe" },
  { label: "Memories", target: "memories" },
  { label: "Love Note", target: "message" },
];

function Navbar({
  menuOpen = false,
  scrollTo,
  toggleMenu,
  theme = "light",
  toggleTheme,
}) {
  const [activeSection, setActiveSection] = useState("home");

  const isDark = theme === "dark";

  const navigationTargets = useMemo(
    () => NAVIGATION.map((item) => item.target),
    []
  );

  // Detect the currently visible section.
  useEffect(() => {
    const sections = navigationTargets
      .map((target) => document.getElementById(target))
      .filter(Boolean);

    if (!sections.length) return;

    const visibilityMap = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibilityMap.set(entry.target.id, {
            isIntersecting: entry.isIntersecting,
            ratio: entry.intersectionRatio,
            top: entry.boundingClientRect.top,
          });
        });

        const visibleSections = sections
          .map((section) => ({
            id: section.id,
            ...visibilityMap.get(section.id),
          }))
          .filter((section) => section.isIntersecting);

        if (visibleSections.length > 0) {
          // Prefer the section closest to the upper reading area.
          const current = visibleSections.reduce((closest, section) => {
            const distance = Math.abs(section.top - window.innerHeight * 0.3);

            return distance < closest.distance
              ? { id: section.id, distance }
              : closest;
          }, {
            id: visibleSections[0].id,
            distance: Infinity,
          });

          setActiveSection(current.id);
        }
      },
      {
        root: null,
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [navigationTargets]);

  // Close mobile navigation with Escape.
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        toggleMenu?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, toggleMenu]);

  // Handle navigation.
  const handleNavigation = useCallback(
    (target) => {
      if (typeof scrollTo === "function") {
        scrollTo(target);
      } else {
        document.getElementById(target)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }

      setActiveSection(target);

      if (menuOpen) {
        toggleMenu?.();
      }
    },
    [scrollTo, menuOpen, toggleMenu]
  );

const handleThemeToggle = useCallback(
  (event) => {
    toggleTheme?.(event);
  },
  [toggleTheme]
);

  return (
    <nav
      className={`navbar ${menuOpen ? "navbar-menu-open" : ""}`}
      aria-label="Main navigation"
    >
      {/* BRAND */}
      <button
        type="button"
        className="brand"
        onClick={() => handleNavigation("home")}
        aria-label="JIAF - Go to Home"
      >
        <span className="brand-icon" aria-hidden="true">
          <Heart size={17} fill="currentColor" />
        </span>

        <span className="brand-name">
          JIAF<span className="brand-dot">.</span>
        </span>
      </button>

      {/* NAVIGATION LINKS */}
      <div
        className={`nav-links ${menuOpen ? "open" : ""}`}
        id="primary-navigation"
        aria-hidden={!menuOpen && undefined}
      >
        {NAVIGATION.map((item) => {
          const isActive = activeSection === item.target;

          return (
            <button
              key={item.target}
              type="button"
              className={`nav-link ${isActive ? "active" : ""}`}
              onClick={() => handleNavigation(item.target)}
              aria-current={isActive ? "location" : undefined}
              tabIndex={!menuOpen ? 0 : undefined}
            >
              <span>{item.label}</span>

              <span
                className="nav-link-indicator"
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {/* ACTIONS */}
      <div className="nav-actions">
        {/* THEME TOGGLE */}
        <button
          type="button"
          className="theme-toggle"
          onClick={handleThemeToggle}
          aria-label={
            isDark
              ? "Switch to light mode"
              : "Switch to dark mode"
          }
          title={
            isDark
              ? "Switch to Light Mode"
              : "Switch to Dark Mode"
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

        {/* CTA */}
        <button
          type="button"
          className="nav-cta"
          onClick={() => handleNavigation("memories")}
        >
          <span>Explore Us</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </button>

        {/* MOBILE MENU TOGGLE */}
        <button
          type="button"
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label={
            menuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? (
            <X size={22} />
          ) : (
            <Menu size={22} />
          )}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
