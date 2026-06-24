import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Booking.css";

const Booking = () => {
  const [minCapacity, setMinCapacity] = useState(1);
  const [maxCapacity, setMaxCapacity] = useState(20);
  const [multiplyPrice, setMultiplyPrice] = useState(true);
  const [itemName, setItemName] = useState("Spots");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const handleBooking = () => {
    alert(
      `Booking confirmed!\nDate: ${selectedDate}\nTime: ${selectedTime}\nCapacity: ${minCapacity}-${maxCapacity}\nItem: ${itemName}`
    );
  };

  return (
    <div className="container py-4">
      <h3 className="fw-bold mb-4">Bookings</h3>
      <div className="row">
        {/* Left panel - Group Booking Config */}
        <div className="col-md-6 mb-4">
          <div className="p-3 border rounded bg-light shadow-sm">
            <h5 className="fw-semibold mb-3">Group Booking</h5>
            <div className="mb-3">
              <label className="form-label fw-semibold">Minimum Capacity</label>
              <input
                type="number"
                className="form-control"
                value={minCapacity}
                onChange={(e) => setMinCapacity(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Maximum Capacity</label>
              <input
                type="number"
                className="form-control"
                value={maxCapacity}
                onChange={(e) => setMaxCapacity(e.target.value)}
              />
            </div>
            <div className="form-check mb-3">
              <input
                type="checkbox"
                className="form-check-input"
                checked={multiplyPrice}
                onChange={() => setMultiplyPrice(!multiplyPrice)}
              />
              <label className="form-check-label fw-semibold">
                Multiply price by number of spots
              </label>
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Bookable Item Name</label>
              <input
                type="text"
                className="form-control"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Right panel - Date & Time Selection */}
        <div className="col-md-6 mb-4">
          <div className="p-3 border rounded bg-light shadow-sm">
            <h5 className="fw-semibold mb-3">Select Date & Time</h5>
            <div className="mb-3">
              <label className="form-label fw-semibold">Date</label>
              <input
                type="date"
                className="form-control"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Time</label>
              <input
                type="time"
                className="form-control"
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
              />
            </div>
            <button className="btn btn-primary w-100 fw-bold" onClick={handleBooking}>
              Confirm Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
