const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const { MongoMemoryServer } = require('mongodb-memory-server');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*', // Allow all origins for development
    methods: ['GET', 'POST']
  }
});

// Import Message model
const Message = require('./models/Message');

// Setup Routes
const messagesRouter = require('./routes/messages');
app.use('/api/messages', messagesRouter);

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  // When a user sends a message
  socket.on('send_message', async (data) => {
    try {
      // Save the message to DB
      const newMessage = new Message({
        sender: data.sender || 'Anonymous',
        content: data.content
      });
      await newMessage.save();

      // Broadcast the message to everyone (including the sender)
      io.emit('receive_message', newMessage);
    } catch (err) {
      console.error('Error saving message:', err);
    }
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Initialize MongoDB and start server
const startServer = async () => {
  try {
    let mongoUri = process.env.MONGO_URI;

    // Use in-memory MongoDB if no URI is provided, for ease of development
    if (!mongoUri) {
      console.log('No MONGO_URI provided in .env. Starting MongoDB in-memory server...');
      const mongoServer = await MongoMemoryServer.create();
      mongoUri = mongoServer.getUri();
      console.log(`In-memory MongoDB started at: ${mongoUri}`);
    }

    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB successfully.');

    const PORT = process.env.PORT || 5000;
    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
};

startServer();
