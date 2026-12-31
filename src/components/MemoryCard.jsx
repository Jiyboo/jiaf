
import {
  ArrowUpRight,
  Clock3,
  Heart,
} from "lucide-react";

// Default hover images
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

function InstagramIcon() {
  return (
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
  );
}

function MemoryCard({ item }) {
  const Icon = item.icon || Heart;

  const hasSocialLinks =
    Array.isArray(item.socialLinks) &&
    item.socialLinks.length > 0;

  const hasAnniversaries =
    Array.isArray(item.anniversaries) &&
    item.anniversaries.length > 0;

  const isComingSoon =
    !hasSocialLinks &&
    !hasAnniversaries &&
    (item.comingSoon || !item.link);

  const image =
    item.image ||
    defaultImages[item.number] ||
    defaultImages["01"];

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

  // Anniversary Collection Card
  if (hasAnniversaries) {
    return (
      <div
        className={`memory-card ${item.color} anniversary-card has-hover-image`}
      >
        {imageLayer}

        <div className="memory-card-content">
          {cardContent}

          <div className="card-anniversary-list">
            {item.anniversaries.map((anniversary) => (
              <a
                key={anniversary.year}
                href={anniversary.link || undefined}
                target={anniversary.link ? "_blank" : undefined}
                rel={
                  anniversary.link
                    ? "noopener noreferrer"
                    : undefined
                }
                className={`card-anniversary-link ${
                  anniversary.link ? "" : "unavailable"
                }`}
                aria-label={`${anniversary.title}${
                  anniversary.link ? "" : " - Coming Soon"
                }`}
                onClick={(event) => {
                  if (!anniversary.link) {
                    event.preventDefault();
                  }
                }}
              >
                <span className="anniversary-year">
                  <Heart
                    size={15}
                    strokeWidth={1.7}
                  />
                  <strong>{anniversary.year}</strong>
                </span>

                <span className="anniversary-info">
                  <strong>{anniversary.title}</strong>
                  <small>{anniversary.description}</small>
                </span>

                <span className="anniversary-action">
                  {anniversary.link ? (
                    <ArrowUpRight size={17} />
                  ) : (
                    <Clock3 size={17} />
                  )}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Social Links Card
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
                <InstagramIcon />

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
