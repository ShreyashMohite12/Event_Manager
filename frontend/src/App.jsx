import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Booking from "./pages/Booking"; 
import EventDetails from "./pages/EventDetails"; 
import Upcoming from "./pages/Upcoming"; // import your UpcomingEvents page

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  // Callback to be called from Login.jsx when login succeeds
  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  return (
    <Router>
      <Routes>
        {/* Login route */}
        <Route
          path="/login"
          element={<Login onLoginSuccess={handleLoginSuccess} />}
        />

        {/* Home route (protected) */}
        <Route
          path="/home"
          element={isLoggedIn ? <Home /> : <Navigate to="/login" />}
        />

        {/* Bookings route (protected) */}
        <Route
          path="/bookings"
          element={isLoggedIn ? <Booking /> : <Navigate to="/login" />}
        />

        {/* EventDetails route (protected) */}
        <Route
          path="/eventdetails"
          element={isLoggedIn ? <EventDetails /> : <Navigate to="/login" />}
        />

        {/* UpcomingEvents route (protected) */}
        <Route
          path="/upcomingevents"
          element={isLoggedIn ? <Upcoming /> : <Navigate to="/login" />}
        />

        {/* Default route */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
};

export default App;
