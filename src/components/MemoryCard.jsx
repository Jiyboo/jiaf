
import {
  ArrowUpRight,
  Clock3,
} from "lucide-react";

// Foto sementara dari Unsplash
const defaultImages = {
  "01":
    "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=900&q=85",
  "02":
    "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=900&q=85",
  "03":
    "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=900&q=85",
  "04":
    "https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=900&q=85",
};

function MemoryCard({ item }) {
  const Icon = item.icon;

  const hasSocialLinks =
    Array.isArray(item.socialLinks) &&
    item.socialLinks.length > 0;

  const isComingSoon =
    !hasSocialLinks && (item.comingSoon || !item.link);

  const image =
    item.image || defaultImages[item.number] || defaultImages["01"];

  const cardContent = (
    <>
      <div className="card-top">
        <span className="card-number">
          {item.number}
        </span>

        <span className="card-icon">
          <Icon size={21} strokeWidth={1.5} />
        </span>
      </div>

      <span className="card-category">
        {item.category}
      </span>

      <h3>{item.title}</h3>

      <p>{item.description}</p>

      <div className="card-bottom">
        <span>{item.date}</span>

        <span className="card-arrow">
          {isComingSoon ? (
            <Clock3 size={18} />
          ) : (
            <ArrowUpRight size={18} />
          )}
        </span>
      </div>
    </>
  );

  // Background image layer
  const imageLayer = (
    <div className="memory-card-image" aria-hidden="true">
      <img
        src={image}
        alt=""
        loading="lazy"
        draggable="false"
      />
      <div className="memory-card-image-overlay" />
    </div>
  );

  // Coming Soon Card
  if (isComingSoon) {
    return (
      <div
        className={`memory-card ${item.color} coming-soon has-hover-image`}
        aria-label={`${item.title} - Coming Soon`}
      >
        {imageLayer}
        <div className="memory-card-content">
          {cardContent}
        </div>
      </div>
    );
  }

  // Instagram Social Card
  if (hasSocialLinks) {
    return (
      <div
        className={`memory-card ${item.color} social-card has-hover-image`}
      >
        {imageLayer}

        <div className="memory-card-content">
          {cardContent}

          <div className="card-social-links">
            {item.socialLinks.map((social) => (
              <a
                key={social.username}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="card-social-link"
                aria-label={`Visit ${social.name}'s Instagram`}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>

                <span className="social-info">
                  <strong>{social.name}</strong>
                  <small>{social.username}</small>
                </span>

                <ArrowUpRight
                  size={16}
                  className="social-arrow"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Normal Memory Card
  return (
    <a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`memory-card ${item.color} has-hover-image`}
    >
      {imageLayer}

      <div className="memory-card-content">
        {cardContent}
      </div>
    </a>
  );
}

export default MemoryCard;
