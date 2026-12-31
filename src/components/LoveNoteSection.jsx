
import { Heart } from "lucide-react";

function LoveNoteSection() {
  return (
    <section className="message-section" id="message">
      <div className="message-decoration">“</div>

      <span className="section-label">
        A LITTLE REMINDER
      </span>

      <h2>
        In a world full of places,
        <br />
        <span>you will always be my favorite.</span>
      </h2>

      <p>
        No matter how many pages we create,
        how many memories we collect, or how many
        stories we write, my favorite part will
        always be having you in them.
      </p>

      <div className="message-signature">
        With all my love
        <Heart size={15} fill="currentColor" />
      </div>
    </section>
  );
}

export default LoveNoteSection;
