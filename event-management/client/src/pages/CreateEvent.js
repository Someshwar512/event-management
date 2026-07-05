import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createEvent } from '../services/eventService';

const CATEGORIES = ['Technology', 'Music', 'Business', 'Sports', 'Education', 'Arts', 'Other'];

const CreateEvent = () => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'Technology',
    date: '',
    time: '',
    location: '',
    city: '',
    capacity: 50,
    isFree: true,
    price: 0,
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const event = await createEvent(form);
      navigate(`/events/${event._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create event');
    }
  };

  return (
    <div className="form-page">
      <h2>Create Event</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Event Name" onChange={handleChange} required />
        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
          required
        />
        <select name="category" onChange={handleChange} value={form.category}>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <input name="date" type="date" onChange={handleChange} required />
        <input name="time" type="time" onChange={handleChange} required />
        <input name="location" placeholder="Venue" onChange={handleChange} required />
        <input name="city" placeholder="City" onChange={handleChange} required />
        <input
          name="capacity"
          type="number"
          min="1"
          placeholder="Maximum Capacity"
          onChange={handleChange}
          required
        />
        <label>
          <input name="isFree" type="checkbox" checked={form.isFree} onChange={handleChange} />
          Free Event
        </label>
        {!form.isFree && (
          <input name="price" type="number" min="0" placeholder="Price" onChange={handleChange} />
        )}
        <button type="submit">Publish Event</button>
      </form>
    </div>
  );
};

export default CreateEvent;
