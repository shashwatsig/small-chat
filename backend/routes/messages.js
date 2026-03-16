const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

// Route to get all previous messages (with an optional limit for large chats)
router.get('/', async (req, res) => {
  try {
    const messages = await Message.find().sort({ timestamp: 1 }).limit(100);
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

module.exports = router;
