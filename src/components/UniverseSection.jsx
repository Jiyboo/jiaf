
import {
  Heart,
  Sparkles,
  Stars,
  Infinity,
} from "lucide-react";

function UniverseSection() {
  return (
    <section className="universe-section" id="universe">
      <div className="section-heading">
        <span className="section-label">
          <Stars size={14} />
          WELCOME TO OUR WORLD
        </span>

        <h2>
          Not just a website,
          <br />
          <span>but a little piece of us.</span>
        </h2>

        <p>
          Every little corner has a story. Every link takes
          you somewhere special. And every moment is a
          reminder of how beautiful our journey is.
        </p>
      </div>

      <div className="universe-details">
        <div className="detail-item">
          <span className="detail-icon">
            <Heart />
          </span>
          <span>Made with love</span>
        </div>

        <div className="detail-divider" />

        <div className="detail-item">
          <span className="detail-icon">
            <Infinity />
          </span>
          <span>Endless memories</span>
        </div>

        <div className="detail-divider" />

        <div className="detail-item">
          <span className="detail-icon">
            <Sparkles />
          </span>
          <span>Our own universe</span>
        </div>
      </div>
    </section>
  );
}

export default UniverseSection;
