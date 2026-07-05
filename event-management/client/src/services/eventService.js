import api from './api';

export const getEvents = async (filters = {}) => {
  const res = await api.get('/events', { params: filters });
  return res.data;
};

export const getFeaturedEvents = async () => {
  const res = await api.get('/events/featured');
  return res.data;
};

export const getEventById = async (id) => {
  const res = await api.get(`/events/${id}`);
  return res.data;
};

export const createEvent = async (data) => {
  const res = await api.post('/events', data);
  return res.data;
};

export const updateEvent = async (id, data) => {
  const res = await api.put(`/events/${id}`, data);
  return res.data;
};

export const deleteEvent = async (id) => {
  const res = await api.delete(`/events/${id}`);
  return res.data;
};

export const getMyEvents = async () => {
  const res = await api.get('/events/my-events');
  return res.data;
};

export const registerForEvent = async (eventId) => {
  const res = await api.post(`/registrations/${eventId}`);
  return res.data;
};

export const cancelRegistration = async (registrationId) => {
  const res = await api.delete(`/registrations/${registrationId}`);
  return res.data;
};

export const getMyRegistrations = async () => {
  const res = await api.get('/registrations/my-events');
  return res.data;
};

export const getEventAttendees = async (eventId) => {
  const res = await api.get(`/registrations/event/${eventId}`);
  return res.data;
};
