const Registration = require('../models/Registration');
const Event = require('../models/Event');
const generateQRCode = require('../utils/generateQRCode');
const { sendConfirmationEmail } = require('../utils/sendEmail');

// @route POST /api/registrations/:eventId
const registerForEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    if (event.registeredCount >= event.capacity) {
      return res.status(400).json({ message: 'Event is full' });
    }

    const existing = await Registration.findOne({ user: req.user._id, event: event._id });
    if (existing) {
      return res.status(400).json({ message: 'Already registered for this event' });
    }

    const registration = await Registration.create({ user: req.user._id, event: event._id });

    const qrCodeDataUrl = await generateQRCode({
      ticketNumber: registration.ticketNumber,
      eventId: event._id,
      userId: req.user._id,
    });
    registration.qrCode = qrCodeDataUrl;
    await registration.save();

    event.registeredCount += 1;
    await event.save();

    // Fire-and-forget email; don't block the response if email fails
    sendConfirmationEmail({
      to: req.user.email,
      event,
      ticketNumber: registration.ticketNumber,
      qrCodeDataUrl,
    }).catch((err) => console.error('Email send failed:', err.message));

    res.status(201).json(registration);
  } catch (error) {
    next(error);
  }
};

// @route DELETE /api/registrations/:id
const cancelRegistration = async (req, res, next) => {
  try {
    const registration = await Registration.findById(req.params.id);
    if (!registration) return res.status(404).json({ message: 'Registration not found' });

    if (registration.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    registration.status = 'cancelled';
    await registration.save();

    await Event.findByIdAndUpdate(registration.event, { $inc: { registeredCount: -1 } });

    res.json({ message: 'Registration cancelled' });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/registrations/my-events
const getMyRegistrations = async (req, res, next) => {
  try {
    const registrations = await Registration.find({ user: req.user._id, status: 'confirmed' })
      .populate('event')
      .sort({ createdAt: -1 });
    res.json(registrations);
  } catch (error) {
    next(error);
  }
};

// @route GET /api/registrations/event/:eventId (admin/organizer: view attendees)
const getEventAttendees = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const isOwner = event.organizer.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const attendees = await Registration.find({ event: event._id, status: 'confirmed' }).populate(
      'user',
      'name email phone'
    );
    res.json(attendees);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerForEvent,
  cancelRegistration,
  getMyRegistrations,
  getEventAttendees,
};
