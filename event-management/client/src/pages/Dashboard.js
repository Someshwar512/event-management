import React, { useEffect, useState } from 'react';
import { getMyEvents, getMyRegistrations, cancelRegistration } from '../services/eventService';

const Dashboard = () => {
  const [myEvents, setMyEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);

  const loadData = async () => {
    try {
      const [eventsData, regsData] = await Promise.all([getMyEvents(), getMyRegistrations()]);
      setMyEvents(eventsData);
      setRegistrations(regsData);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCancel = async (regId) => {
    await cancelRegistration(regId);
    loadData();
  };

  const now = new Date();

  return (
    <div className="dashboard">
      <h2>My Registered Events</h2>
      <div className="event-grid">
        {registrations.length === 0 ? (
          <p>You haven't registered for any events yet.</p>
        ) : (
          registrations.map((reg) => (
            <div className="event-card" key={reg._id}>
              <h3>{reg.event.title}</h3>
              <p>Ticket: {reg.ticketNumber}</p>
              <p>{new Date(reg.event.date) >= now ? '🟢 Upcoming' : '⚪ Past'}</p>
              <button onClick={() => handleCancel(reg._id)}>Cancel Registration</button>
            </div>
          ))
        )}
      </div>

      <h2>Events I've Created</h2>
      <div className="event-grid">
        {myEvents.length === 0 ? (
          <p>You haven't created any events yet.</p>
        ) : (
          myEvents.map((event) => (
            <div className="event-card" key={event._id}>
              <h3>{event.title}</h3>
              <p>📅 {new Date(event.date).toDateString()}</p>
              <p>
                Registered: {event.registeredCount}/{event.capacity}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
