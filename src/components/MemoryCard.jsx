
import { ArrowUpRight, Clock3 } from "lucide-react";

function MemoryCard({ item }) {
  const Icon = item.icon;
  const isComingSoon = item.comingSoon || !item.link;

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
