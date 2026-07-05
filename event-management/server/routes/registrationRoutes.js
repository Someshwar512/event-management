const express = require('express');
const {
  registerForEvent,
  cancelRegistration,
  getMyRegistrations,
  getEventAttendees,
} = require('../controllers/registrationController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/my-events', protect, getMyRegistrations);
router.get('/event/:eventId', protect, getEventAttendees);
router.post('/:eventId', protect, registerForEvent);
router.delete('/:id', protect, cancelRegistration);

module.exports = router;
