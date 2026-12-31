
import { useEffect, useState } from "react";
import "./RelationshipCounter.css";

// Relationship starting date: December 31, 2025 at 01:00 WIB
const RELATIONSHIP_START = new Date(2025, 11, 31, 1, 0, 0);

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

  // Calculate complete calendar months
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

  // Calculate remaining elapsed time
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

const formatNumber = (number) => {
  return String(number).padStart(2, "0");
};

function RelationshipCounter() {
  const [currentTime, setCurrentTime] = useState(
    () => new Date()
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const duration = calculateRelationshipDuration(
    RELATIONSHIP_START,
    currentTime
  );

  const durationItems = [
    {
      label: "Years",
      value: duration.years,
    },
    {
      label: "Months",
      value: duration.months,
    },
    {
      label: "Weeks",
      value: duration.weeks,
    },
    {
      label: "Days",
      value: duration.days,
    },
    {
      label: "Hours",
      value: duration.hours,
    },
    {
      label: "Minutes",
      value: duration.minutes,
    },
  ];

  return (
    <section
      className="relationship-section"
      id="our-journey"
    >
      <div className="relationship-container">

        {/* Section Heading */}
        <div className="relationship-heading">
          <span className="relationship-eyebrow">
            A LITTLE REMINDER OF US
          </span>

          <h2>
            Every Second,
            <br />
            <span>With You.</span>
          </h2>

          <p>
            Every moment has become a beautiful part
            of our story. And I would choose you,
            over and over again.
          </p>
        </div>

        {/* Main Counter Card */}
        <div className="relationship-card">

          <div className="relationship-card-header">
            <span className="relationship-heart">
              ♥
            </span>

            <span className="relationship-status">
              OUR LOVE STORY
            </span>

            <span className="relationship-heart">
              ♥
            </span>
          </div>

          <div className="relationship-anniversary">
            <span>TOGETHER SINCE</span>

            <h3>31 December 2025</h3>

            <p>01:00 AM · A moment worth remembering</p>
          </div>

          <div className="relationship-divider">
            <span>♡</span>
          </div>

          {/* Years, Months, Weeks, Days, Hours, Minutes */}
          <div className="relationship-grid">
            {durationItems.map((item) => (
              <div
                className="relationship-item"
                key={item.label}
              >
                <span className="relationship-value">
                  {item.value}
                </span>

                <span className="relationship-label">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Live Seconds Counter */}
          <div className="relationship-seconds">
            <span className="seconds-label">
              AND EVERY SECOND...
            </span>

            <div className="seconds-value">
              {formatNumber(duration.seconds)}
            </div>

            <span className="seconds-unit">
              SECONDS
            </span>

            <span className="seconds-heart">
              ♥
            </span>
          </div>

          <div className="relationship-card-footer">
            <span>
              {duration.started
                ? "Our story continues..."
                : "Our beautiful story is about to begin."}
            </span>
          </div>
        </div>

        {/* Romantic Closing */}
        <div className="relationship-quote">
          <span className="quote-mark">“</span>

          <p>
            It was never about counting the days,
            but making every day count with you.
          </p>

          <span className="quote-signature">
            WITH LOVE, ALWAYS.
          </span>
        </div>

      </div>
    </section>
  );
}

export default RelationshipCounter;
