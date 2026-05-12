const express = require('express');
const { body } = require('express-validator');
const {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} = require('../controllers/eventController');
const { protect } = require('../middleware/authMiddleware');
const { validate } = require('../middleware/validateMiddleware');

const router = express.Router();

const eventValidation = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 255 }).withMessage('Title max 255 characters'),
  body('description').optional().isLength({ max: 2000 }).withMessage('Description max 2000 characters'),
  body('reminder_time').isISO8601().withMessage('reminder_time must be a valid ISO 8601 date').toDate(),
];

// All routes are protected
router.use(protect);

router.get('/', getEvents);
router.get('/:id', getEventById);
router.post('/', eventValidation, validate, createEvent);
router.put('/:id', eventValidation, validate, updateEvent);
router.delete('/:id', deleteEvent);

module.exports = router;
