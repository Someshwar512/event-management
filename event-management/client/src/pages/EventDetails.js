import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getEventById, registerForEvent } from '../services/eventService';

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    getEventById(id).then(setEvent).catch(console.error);
  }, [id]);

  const handleRegister = async () => {
    setMessage('');
    try {
      await registerForEvent(id);
      setMessage('✅ Registered! Check your email for confirmation and your QR ticket.');
      const updated = await getEventById(id);
      setEvent(updated);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Registration failed');
    }
  };

  if (!event) return <p>Loading...</p>;

  const seatsLeft = event.capacity - event.registeredCount;

  return (
    <div className="event-details">
      <h1>{event.title}</h1>
      <p>{event.description}</p>
      <p>📅 {new Date(event.date).toDateString()} at {event.time}</p>
      <p>📍 {event.location}, {event.city}</p>
      <p>Seats Left: {seatsLeft}</p>
      <p>{event.isFree ? 'Free' : `Price: $${event.price}`}</p>

      {message && <p className="notice">{message}</p>}

      <button onClick={handleRegister} disabled={seatsLeft <= 0}>
        {seatsLeft > 0 ? 'Register for Event' : 'Sold Out'}
      </button>
    </div>
  );
};

export default EventDetails;
