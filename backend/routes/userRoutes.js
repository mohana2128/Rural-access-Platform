const express = require('express');
const router = express.Router();
const { updateProfile } = require('../controllers/userController');

router.put('/:id', updateProfile);

module.exports = router;
