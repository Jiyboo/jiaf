
import "./App.css";

import { useState, useEffect } from "react";
import { flushSync } from "react-dom";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import RelationshipCounter from "./components/RelationshipCounter";
import UniverseSection from "./components/UniverseSection";
import MemoriesSection from "./components/MemoriesSection";
import LoveNoteSection from "./components/LoveNoteSection";
import Footer from "./components/Footer";

import { useScrollNavigation } from "./hooks/useScrollNavigation";

function App() {
  const {
    menuOpen,
    scrollTo,
    toggleMenu,
  } = useScrollNavigation();

  // Theme state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("jiaf-theme") || "light";
  });

  // Apply theme and save preference
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("jiaf-theme", theme);
  }, [theme]);

  // Telegram-style circular theme transition
  const toggleTheme = (event) => {
    const nextTheme = theme === "light" ? "dark" : "light";

    const x = event.clientX;
    const y = event.clientY;

    // Browser fallback
    if (!document.startViewTransition) {
      setTheme(nextTheme);
      return;
    }

    // Set animation origin
    document.documentElement.style.setProperty(
      "--theme-x",
      `${x}px`
    );

    document.documentElement.style.setProperty(
      "--theme-y",
      `${y}px`
    );

    // Start transition
    const transition = document.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme);
      });
    });

    // Cleanup after animation
    transition.finished.finally(() => {
      document.documentElement.style.removeProperty("--theme-x");
      document.documentElement.style.removeProperty("--theme-y");
    });
  };

  return (
    <main>
      {/* NAVIGATION */}
      <Navbar
        menuOpen={menuOpen}
        scrollTo={scrollTo}
        toggleMenu={toggleMenu}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* HERO */}
      <HeroSection scrollTo={scrollTo} />

      {/* RELATIONSHIP DURATION */}
      <RelationshipCounter />

      {/* OUR UNIVERSE */}
      <UniverseSection />

      {/* MEMORIES */}
      <MemoriesSection />

      {/* LOVE NOTE */}
      <LoveNoteSection />

      {/* FOOTER */}
      <Footer />
    </main>
  );
}

export default App;
