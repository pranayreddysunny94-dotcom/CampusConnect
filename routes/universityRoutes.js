const express = require('express');
const router = express.Router();

const universityController = require('../controllers/universityController');

router.get('/', universityController.home);
router.get('/about', universityController.about);
router.get('/academics', universityController.academics);
router.get('/research', universityController.research);
router.get('/campus-life', universityController.campusLife);
router.get('/news', universityController.news);
router.get('/contact', universityController.contact);

module.exports = router;