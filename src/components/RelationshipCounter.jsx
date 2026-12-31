import { useEffect, useState } from "react";

// 31 December 2025, 01:00 WIB
const RELATIONSHIP_START = new Date("2025-12-31T01:00:00+07:00");

const addCalendarMonths = (date, months) => {
  const result = new Date(date);
  const originalDay = result.getDate();

  result.setDate(1);
  result.setMonth(result.getMonth() + months);

  const lastDay = new Date(
    result.getFullYear(),
    result.getMonth() + 1,
    0
  ).getDate();

  result.setDate(Math.min(originalDay, lastDay));

  return result;
};

const calculateRelationshipDuration = (start, end) => {
  if (end < start) {
    return {
      years: 0,
      months: 0,
      weeks: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      started: false,
    };
  }

  let totalMonths =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());

  let calendarAnchor = addCalendarMonths(start, totalMonths);

  if (calendarAnchor > end) {
    totalMonths -= 1;
    calendarAnchor = addCalendarMonths(start, totalMonths);
  }

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  let remaining = end.getTime() - calendarAnchor.getTime();

  const weeks = Math.floor(
    remaining / (7 * 24 * 60 * 60 * 1000)
  );

  remaining %= 7 * 24 * 60 * 60 * 1000;

  const days = Math.floor(
    remaining / (24 * 60 * 60 * 1000)
  );

  remaining %= 24 * 60 * 60 * 1000;

  const hours = Math.floor(
    remaining / (60 * 60 * 1000)
  );

  remaining %= 60 * 60 * 1000;

  const minutes = Math.floor(
    remaining / (60 * 1000)
  );

  remaining %= 60 * 1000;

  const seconds = Math.floor(remaining / 1000);

  return {
    years,
    months,
    weeks,
    days,
    hours,
    minutes,
    seconds,
    started: true,
  };
};

const formatNumber = (number) => String(number).padStart(2, "0");

function RelationshipCounter() {
  const [currentTime, setCurrentTime] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const duration = calculateRelationshipDuration(
    RELATIONSHIP_START,
    currentTime
  );

  const durationItems = [
    { label: "Years", value: duration.years },
    { label: "Months", value: duration.months },
    { label: "Weeks", value: duration.weeks },
    { label: "Days", value: duration.days },
    { label: "Hours", value: duration.hours },
    { label: "Minutes", value: duration.minutes },
  ];

  return (
    <section
      className="relationship-section"
      id="our-journey"
      aria-labelledby="relationship-title"
    >
      <div className="relationship-container">
        {/* Section heading */}
        <header className="relationship-heading">
          <span className="relationship-eyebrow">
            <span className="relationship-eyebrow-line" />
            A LITTLE REMINDER OF US
            <span className="relationship-eyebrow-line" />
          </span>

          <h2 id="relationship-title">
            Every Second,
            <br />
            <span>With You.</span>
          </h2>

          <p>
            Every moment has become a beautiful part
            of our story. And I would choose you,
            over and over again.
          </p>
        </header>

        {/* Counter card */}
        <div className="relationship-card">
          <div className="relationship-card-header">
            <span className="relationship-heart" aria-hidden="true">
              ♥
            </span>

            <span className="relationship-status">
              OUR LOVE STORY
            </span>

            <span className="relationship-heart" aria-hidden="true">
              ♥
            </span>
          </div>

          {/* Starting date */}
          <div className="relationship-anniversary">
            <span className="relationship-overline">
              OUR JOURNEY BEGAN ON
            </span>

            <h3>31 December 2025</h3>

            <p>
              <span className="relationship-date-dot" />
              01:00 AM · A moment worth remembering
            </p>
          </div>

          <div className="relationship-divider" aria-hidden="true">
            <span>♡</span>
          </div>

          {/* Duration */}
          <div
            className="relationship-grid"
            aria-label="Relationship duration"
          >
            {durationItems.map((item) => (
              <div className="relationship-item" key={item.label}>
                <span className="relationship-value">
                  {formatNumber(item.value)}
                </span>

                <span className="relationship-label">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Live seconds */}
          <div className="relationship-seconds">
            <div className="seconds-heading">
              <span className="seconds-indicator" />
              <span className="seconds-label">
                AND EVERY SECOND...
              </span>
            </div>

            <div
              className="seconds-value"
              role="timer"
              aria-live="off"
              aria-label={`${duration.seconds} seconds`}
            >
              {formatNumber(duration.seconds)}
            </div>

            <span className="seconds-unit">
              SECONDS
            </span>

            <span className="seconds-heart" aria-hidden="true">
              ♥
            </span>
          </div>

          <div className="relationship-card-footer">
            <span className="footer-heart" aria-hidden="true">
              ♡
            </span>

            <span>
              {duration.started
                ? "Our story continues, one second at a time."
                : "Our beautiful story is about to begin."}
            </span>

            <span className="footer-heart" aria-hidden="true">
              ♡
            </span>
          </div>
        </div>

        {/* Closing quote */}
        <footer className="relationship-quote">
          <span className="quote-mark" aria-hidden="true">
            “
          </span>

          <p>
            It was never about counting the days,
            but making every day count with you.
          </p>

          <span className="quote-signature">
            WITH LOVE, ALWAYS.
          </span>
        </footer>
      </div>
    </section>
  );
}

export default RelationshipCounter;