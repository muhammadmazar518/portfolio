const express = require('express');
const router = express.Router();
const { submitContact } = require('../controllers/contactController');
const { contactValidation, handleValidationErrors } = require('../middleware/validation');

router.post('/', contactValidation, handleValidationErrors, submitContact);

module.exports = router;
