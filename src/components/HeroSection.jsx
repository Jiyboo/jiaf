
import {
  Heart,
  ArrowUpRight,
  Sparkles,
  Stars,
} from "lucide-react";

const particles = Array.from({ length: 12 }, (_, index) => index);

function HeroSection({ scrollTo }) {
  const handleSpotlight = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    event.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    event.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  const handleExplore = () => {
    if (typeof scrollTo === "function") {
      scrollTo("universe");
    }
  };

  return (
    <section
      className="hero"
      id="home"
      onMouseMove={handleSpotlight}
    >
      {/* Background atmosphere */}
      <div className="hero-background" aria-hidden="true">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="hero-grid" />
        <div className="hero-spotlight" />

        {particles.map((particle) => (
          <span
            key={particle}
            className={`hero-particle particle-${particle + 1}`}
          />
        ))}
      </div>

      {/* Floating decorations */}
      <div className="hero-decoration decoration-one" aria-hidden="true">
        ♡
      </div>

      <div className="hero-decoration decoration-two" aria-hidden="true">
        ✦
      </div>

      <div className="hero-decoration decoration-three" aria-hidden="true">
        ♡
      </div>

      <div className="hero-decoration decoration-four" aria-hidden="true">
        ✧
      </div>

      <div className="hero-decoration decoration-five" aria-hidden="true">
        <Stars size={24} strokeWidth={1} />
      </div>

      {/* Main content */}
      <div className="hero-content">
        <div className="eyebrow hero-reveal reveal-one">
          <Sparkles size={14} className="eyebrow-sparkle" />
          <span>A LITTLE WORLD MADE FOR TWO</span>
          <Sparkles size={14} className="eyebrow-sparkle" />
        </div>

        <h1 className="hero-title hero-reveal reveal-two">
          You are my
          <br />
          favorite <span className="hero-highlight">universe.</span>
        </h1>

        <p className="hero-description hero-reveal reveal-three">
          A little place where our memories live,
          our stories unfold, and every little moment
          becomes something worth remembering.
        </p>

        <div className="hero-action hero-reveal reveal-four">
          <button
            className="primary-button"
            onClick={handleExplore}
            type="button"
          >
            <span>Discover Our World</span>
            <span className="button-icon">
              <ArrowUpRight size={17} />
            </span>
          </button>
        </div>

        <div className="hero-caption hero-reveal reveal-five">
          <span className="caption-line" />
          <span>MADE WITH LOVE, JUST FOR US</span>
          <Heart
            size={12}
            fill="currentColor"
            className="caption-heart"
          />
          <span className="caption-line" />
        </div>
      </div>

      {/* Side note */}
      <div className="hero-side-note">
        <span className="side-note-dot" />
        EST. WITH LOVE · FOREVER & ALWAYS
      </div>

      {/* Scroll indicator */}
      <button
        className="hero-bottom"
        type="button"
        onClick={handleExplore}
        aria-label="Scroll to discover our world"
      >
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-indicator">
          <span className="scroll-indicator-dot" />
        </span>
      </button>

      {/* Decorative bottom detail */}
      <div className="hero-bottom-decoration" aria-hidden="true">
        <span />
        <Heart size={10} fill="currentColor" />
        <span />
      </div>
    </section>
  );
}

export default HeroSection;
