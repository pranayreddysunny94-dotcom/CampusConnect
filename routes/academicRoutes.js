const express = require('express');
const router = express.Router();

const academicController = require('../controllers/academicController');

router.get('/events', academicController.events);
router.get('/events/:eventId', academicController.eventDetails);
router.get('/calendar', academicController.calendar);

module.exports = router;