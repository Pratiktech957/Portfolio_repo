const express = require('express');
const router = express.Router();
const { saveChat, getChatHistory } = require('../controllers/chat.controller');

router.post('/', saveChat);
router.get('/:conversationId', getChatHistory);

module.exports = router;   // ✅ IMPORTANT
