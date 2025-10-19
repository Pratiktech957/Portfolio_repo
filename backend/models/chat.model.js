const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
  userMessage: String,
  aiResponse: String,
  modelUsed: { type: String, default: 'gemini' },
  timestamp: { type: Date, default: Date.now },
  conversationId: { type: String, default: 'default' }
});

module.exports = mongoose.model('ChatMessage', chatSchema);
