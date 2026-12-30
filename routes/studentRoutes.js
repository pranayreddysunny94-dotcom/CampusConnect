const express = require('express');
const router = express.Router();

const studentController = require('../controllers/studentController');

router.get('/register/:eventId', studentController.registration);

router.post('/register/:eventId', studentController.submitRegistration);

router.get('/student-services', studentController.studentServices);

module.exports = router;
