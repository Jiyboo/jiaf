
import { Heart } from "lucide-react";
import { memories } from "../data/memories";
import MemoryCard from "./MemoryCard";

function MemoriesSection() {
  const totalMemories = String(memories.length).padStart(2, "0");

  return (
    <section className="memories-section" id="memories">
      <div className="memories-top">
        <div>
          <span className="section-label">
            OUR LITTLE COLLECTION
          </span>

          <h2>
            A world of <span>memories.</span>
          </h2>

          <p>
            Choose a little door and let’s revisit
            something beautiful.
          </p>
        </div>

        <span className="collection-count">
          {totalMemories} SPECIAL PLACES
        </span>
      </div>

      <div className="memory-grid">
        {memories.map((item) => (
          <MemoryCard
            key={item.number}
            item={item}
          />
        ))}
      </div>

      <div className="collection-note">
        <Heart size={14} fill="currentColor" />
        MORE MEMORIES, MORE REASONS TO SMILE.
      </div>
    </section>
  );
}

export default MemoriesSection;
