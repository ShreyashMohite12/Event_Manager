import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Upcoming.css";

const Upcoming = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    // For now, we’ll hardcode June 2026 live events.
    // Later you can fetch from your backend or an API.
    setEvents([
      {
        id: 1,
        name: "Shabd – Poetry & Music",
        date: "June 5, 2026",
        time: "7:30 PM",
        venue: "NMACC, Mumbai",
        description:
          "An immersive evening of Urdu poetry, storytelling, and live music featuring Waseem Barelvi, Ratna Pathak Shah, and more.",
      },
      {
        id: 2,
        name: "Anime India Festival",
        date: "June 6–7, 2026",
        time: "10:00 AM onwards",
        venue: "Yashobhoomi Convention Centre, Delhi",
        description:
          "India’s largest anime & cosplay festival with live performances, gaming tournaments, and Japanese pop culture showcases.",
      },
      {
        id: 3,
        name: "Shimla Summer Festival",
        date: "June 8–12, 2026",
        time: "11:00 AM onwards",
        venue: "The Ridge, Shimla",
        description:
          "Five days of folk dances, food stalls, competitions, flower shows, and Himachali cultural performances.",
      },
      {
        id: 4,
        name: "Amaal Mallik Live Concert",
        date: "June 5, 2026",
        time: "8:00 PM",
        venue: "X Live, Gurugram",
        description:
          "Bollywood composer and singer Amaal Mallik performs hits from Kabir Singh, M.S. Dhoni, and more.",
      },
    ]);
  }, []);

  return (
    <div className="container py-4">
      <h3 className="fw-bold mb-4">Upcoming Live Events</h3>
      {events.length > 0 ? (
        <div className="list-group">
          {events.map((event) => (
            <div
              key={event.id}
              className="list-group-item mb-4 p-3 shadow-sm rounded"
            >
              <h5 className="fw-semibold">{event.name}</h5>
              <p className="text-muted mb-1">
                {event.date} • {event.time}
              </p>
              <p>
                <strong>Venue:</strong> {event.venue}
              </p>
              <p>{event.description}</p>
              <button className="btn btn-sm btn-primary">+ Add to Calendar</button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-muted">No upcoming events scheduled.</p>
      )}
    </div>
  );
};

export default Upcoming;
