const ChatMessage = require('../models/chat.model');

exports.saveChat = async (req, res) => {
  const { userMessage, aiResponse, modelUsed, conversationId } = req.body;

  if (!userMessage || !aiResponse) {
    return res.status(400).json({ error: 'Message and response are required.' });
  }

  try {
    const chat = new ChatMessage({
      userMessage,
      aiResponse,
      modelUsed,
      conversationId
    });
    await chat.save();
    res.status(201).json({ message: 'Chat saved successfully!', id: chat._id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save chat message.' });
  }
};

exports.getChatHistory = async (req, res) => {
  try {
    const messages = await ChatMessage.find({ conversationId: req.params.conversationId })
      .sort({ timestamp: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch chat history.' });
  }
};
