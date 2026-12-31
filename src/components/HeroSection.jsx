
import {
  Heart,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

function HeroSection({ scrollTo }) {
  return (
    <section className="hero" id="home">
      <div className="hero-decoration decoration-one">♡</div>
      <div className="hero-decoration decoration-two">✦</div>
      <div className="hero-decoration decoration-three">♡</div>

      <div className="hero-content">
        <div className="eyebrow">
          <Sparkles size={14} />
          A LITTLE WORLD MADE FOR TWO
          <Sparkles size={14} />
        </div>

        <h1>
          You are my
          <br />
          favorite <span>universe.</span>
        </h1>

        <p className="hero-description">
          A little place where our memories live,
          our stories unfold, and every little moment
          becomes something worth remembering.
        </p>

        <button
          className="primary-button"
          onClick={() => scrollTo("universe")}
        >
          Discover Our World
          <ArrowUpRight size={17} />
        </button>

        <div className="hero-caption">
          <span className="caption-line" />
          MADE WITH LOVE, JUST FOR US
          <Heart size={12} fill="currentColor" />
        </div>
      </div>

      <div className="hero-side-note">
        EST. WITH LOVE · FOREVER & ALWAYS
      </div>

      <div className="hero-bottom">
        <span>SCROLL TO EXPLORE</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}

export default HeroSection;
