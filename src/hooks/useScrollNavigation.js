
import { useState, useCallback } from "react";

export function useScrollNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setMenuOpen(false);
  }, []);

  const toggleMenu = useCallback(() => {
    setMenuOpen((previous) => !previous);
  }, []);

  return {
    menuOpen,
    scrollTo,
    toggleMenu,
    setMenuOpen,
  };
}
