const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const connectDB = require('./config/db');

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// static folders
app.use(express.static(path.join(__dirname, '../public')));
app.use('/images', express.static(path.join(__dirname, '../images')));

// connect db
connectDB();

// routes
const chatRoutes = require('./routes/chat.routes');
const messageRoutes = require('./routes/message.routes');

app.use('/api/chat', chatRoutes);
app.use('/api/contact', messageRoutes);

// ✅ catch-all for frontend (regex for Express 5)
app.get(/.*/, (req, res) => {
  res.sendFile(path.resolve(__dirname, '../public', 'index.html'));
});

const PORT = process.env.PORT || 5050;
app.listen(PORT, () => {
  console.log(`🚀 Server running at: http://localhost:${PORT}`);
});

