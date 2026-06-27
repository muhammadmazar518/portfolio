const Contact = require('../models/Contact');
const { sendContactEmail } = require('../config/email');

exports.submitContact = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    if (process.env.MONGODB_URI) {
      await Contact.create({ name, email, subject, message });
    }

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      await sendContactEmail({ name, email, subject, message });
    }

    res.status(200).json({
      success: true,
      message: 'Message received! I will check my inbox and get back to you shortly.',
    });
  } catch (error) {
    next(error);
  }
};
