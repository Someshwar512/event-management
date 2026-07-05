import React from 'react';
import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
  const dateLabel = new Date(event.date).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
  });

  return (
    <div className="event-card">
      <h3>{event.title}</h3>
      <p>📅 {dateLabel}</p>
      <p>📍 {event.city}</p>
      <p>Seats Left: {event.capacity - event.registeredCount}</p>
      <Link to={`/events/${event._id}`}>
        <button>View Details</button>
      </Link>
    </div>
  );
};

export default EventCard;
