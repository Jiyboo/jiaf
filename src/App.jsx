
import "./App.css";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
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

  return (
    <main>
      <Navbar
        menuOpen={menuOpen}
        scrollTo={scrollTo}
        toggleMenu={toggleMenu}
      />

      <HeroSection scrollTo={scrollTo} />

      <UniverseSection />

      <MemoriesSection />

      <LoveNoteSection />

      <Footer />
    </main>
  );
}

export default App;
