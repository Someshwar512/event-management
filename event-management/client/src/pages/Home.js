import React, { useEffect, useState } from 'react';
import EventCard from '../components/EventCard';
import { getEvents } from '../services/eventService';

const CATEGORIES = ['Technology', 'Music', 'Business', 'Sports', 'Education', 'Arts', 'Other'];

const Home = () => {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const data = await getEvents({ search, category, status: 'upcoming' });
      setEvents(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchEvents();
  };

  return (
    <div className="home-page">
      <h1>Discover Events</h1>

      <form onSubmit={handleSearchSubmit} className="search-bar">
        <input
          type="text"
          placeholder="🔍 Search events"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <button type="submit">Search</button>
      </form>

      {loading ? (
        <p>Loading events...</p>
      ) : (
        <div className="event-grid">
          {events.length === 0 ? (
            <p>No events found.</p>
          ) : (
            events.map((event) => <EventCard key={event._id} event={event} />)
          )}
        </div>
      )}
    </div>
  );
};

export default Home;
