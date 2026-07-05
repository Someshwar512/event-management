const Event = require('../models/Event');

// @route POST /api/events
const createEvent = async (req, res, next) => {
  try {
    const event = await Event.create({ ...req.body, organizer: req.user._id });
    res.status(201).json(event);
  } catch (error) {
    next(error);
  }
};

// @route GET /api/events
// Supports query params: search, category, city, date, status (upcoming/past), price (free/paid)
const getEvents = async (req, res, next) => {
  try {
    const { search, category, city, status, price } = req.query;
    const query = { isPublished: true };

    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }
    if (category) query.category = category;
    if (city) query.city = { $regex: city, $options: 'i' };

    if (status === 'upcoming') query.date = { $gte: new Date() };
    if (status === 'past') query.date = { $lt: new Date() };

    if (price === 'free') query.isFree = true;
    if (price === 'paid') query.isFree = false;

    const events = await Event.find(query).sort({ date: 1 }).populate('organizer', 'name email');
    res.json(events);
  } catch (error) {
    next(error);
  }
};

// @route GET /api/events/featured
const getFeaturedEvents = async (req, res, next) => {
  try {
    const events = await Event.find({ isFeatured: true, isPublished: true }).limit(6);
    res.json(events);
  } catch (error) {
    next(error);
  }
};

// @route GET /api/events/:id
const getEventById = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id).populate('organizer', 'name email');
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json(event);
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/events/:id
const updateEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const isOwner = event.organizer.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to edit this event' });
    }

    Object.assign(event, req.body);
    const updated = await event.save();
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

// @route DELETE /api/events/:id
const deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const isOwner = event.organizer.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this event' });
    }

    await event.deleteOne();
    res.json({ message: 'Event deleted' });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/events/my-events (organizer's own events)
const getMyEvents = async (req, res, next) => {
  try {
    const events = await Event.find({ organizer: req.user._id }).sort({ date: 1 });
    res.json(events);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createEvent,
  getEvents,
  getFeaturedEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  getMyEvents,
};
