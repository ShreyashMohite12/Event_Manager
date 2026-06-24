import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./EventDetails.css";

const EventDetails = () => {
  const [events, setEvents] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    // Fetch events with details from backend
    fetch("http://localhost:8000/events", {
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    })
      .then((res) => res.json())
      .then((data) => setEvents(data))
      .catch((err) => console.error("Error fetching event details:", err));
  }, [token]);

  return (
    <div className="container py-4">
      <h3 className="fw-bold mb-4">Event Details</h3>

      {events.length > 0 ? (
        <div className="list-group">
          {events.map((event) => (
            <div
              key={event.id}
              className="list-group-item mb-4 p-3 shadow-sm rounded"
            >
              <h5 className="fw-semibold">{event.name}</h5>
              <p className="text-muted mb-1">
                Last Updated: {event.updated}
              </p>
              <p>
                <strong>Description:</strong>{" "}
                {event.description || "No description available"}
              </p>
              <p>
                <strong>Start:</strong> {event.start || "N/A"} <br />
                <strong>End:</strong> {event.end || "N/A"}
              </p>
              <p>
                <strong>Venue:</strong> {event.venue || "N/A"} <br />
                <strong>Performer:</strong> {event.performer || "N/A"}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-muted">No event details available.</p>
      )}
    </div>
  );
};

export default EventDetails;
