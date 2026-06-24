import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; 
import "bootstrap/dist/css/bootstrap.min.css";
import "./Home.css";

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [events, setEvents] = useState([]);
  const [newEventName, setNewEventName] = useState("");

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // Load events from backend on mount
  useEffect(() => {
    fetch("http://localhost:8000/events", {
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    })
      .then((res) => res.json())
      .then((data) => setEvents(data))
      .catch((err) => console.error("Error fetching events:", err));
  }, [token]);

  const filteredEvents = events.filter((event) =>
    event.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Delete handler
  const handleDelete = (id) => {
    fetch(`http://localhost:8000/events/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(() => fetch("http://localhost:8000/events"))
      .then((res) => res.json())
      .then((data) => setEvents(data))
      .catch((err) => console.error("Error deleting event:", err));
  };

  // Edit handler
  const handleEdit = (id) => {
    const newName = prompt("Enter new event name:");
    if (newName) {
      const updatedEvent = {
        name: newName,
        updated: new Date().toDateString(),
      };

      fetch(`http://localhost:8000/events/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(updatedEvent),
      })
        .then(() => fetch("http://localhost:8000/events"))
        .then((res) => res.json())
        .then((data) => setEvents(data))
        .catch((err) => console.error("Error editing event:", err));
    }
  };

  // Create handler
  const handleCreate = () => {
    if (newEventName.trim()) {
      const newEvent = {
        name: newEventName,
        updated: new Date().toDateString(),
      };

      fetch("http://localhost:8000/events", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(newEvent),
      })
        .then(() => {
          setNewEventName("");
          return fetch("http://localhost:8000/events");
        })
        .then((res) => res.json())
        .then((data) => setEvents(data))
        .catch((err) => console.error("Error creating event:", err));
    } else {
      alert("Please enter an event name");
    }
  };

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="container py-4">
      {/* Top bar */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold">Events</h3>
        <div className="d-flex gap-2">
          <input
            type="text"
            className="form-control"
            placeholder="New Event Name"
            value={newEventName}
            onChange={(e) => setNewEventName(e.target.value)}
          />
          <button className="btn btn-success" onClick={handleCreate}>
            Create Event
          </button>
          <button
            className="btn btn-primary"
            onClick={() => navigate("/bookings")}
          >
            Bookings
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => navigate("/eventdetails")}
          >
            EventDetails
          </button>
          <button
            className="btn btn-info"
            onClick={() => navigate("/upcomingevents")}
          >
            UpcomingEvents
          </button>
          <button className="btn btn-danger" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {/* Search bar */}
      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search for events"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Event list */}
      <div className="list-group">
        {filteredEvents.map((event) => (
          <div
            key={event.id}
            className={`list-group-item d-flex justify-content-between align-items-center ${
              event.name === "Site A Showcase" ? "border border-danger" : ""
            }`}
          >
            <div>
              <span className="fw-semibold">{event.name}</span>
              <br />
              <small className="text-muted">Last Updated: {event.updated}</small>
            </div>
            <div className="d-flex gap-2">
              <button
                className="btn btn-sm btn-warning"
                onClick={() => handleEdit(event.id)}
              >
                Edit
              </button>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => handleDelete(event.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
