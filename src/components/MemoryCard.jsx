
import {
  ArrowUpRight,
  Clock3,
  Instagram,
} from "lucide-react";

function MemoryCard({ item }) {
  const Icon = item.icon;

  const hasSocialLinks =
    Array.isArray(item.socialLinks) &&
    item.socialLinks.length > 0;

  const isComingSoon =
    !hasSocialLinks && (item.comingSoon || !item.link);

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

  // Coming Soon Card
  if (isComingSoon) {
    return (
      <div
        className={`memory-card ${item.color} coming-soon`}
        aria-label={`${item.title} - Coming Soon`}
      >
        {cardContent}
      </div>
    );
  }

  // Instagram Social Card
  if (hasSocialLinks) {
    return (
      <div
        className={`memory-card ${item.color} social-card`}
      >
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
              <Instagram size={16} />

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
    );
  }

  // Normal Memory Card
  return (
    <a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`memory-card ${item.color}`}
    >
      {cardContent}
    </a>
  );
}

export default MemoryCard;
