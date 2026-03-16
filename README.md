# MERN Real-Time Chat Application

![Project Screenshot](./Screenshot.png)

A full-stack real-time chat application built with the MERN stack (MongoDB, Express, React, Node.js) and Socket.io.

## Features

- **Real-Time Communication**: Instant message delivery powered by Socket.io.
- **Frontend App**: Lightning-fast React application bootstrapped with Vite.
- **Backend API**: RESTful API and WebSocket server built with Node.js and Express.
- **Database**: Uses `mongodb-memory-server` and `mongoose` for quick, localized testing without needing a standalone MongoDB instance.

## Tech Stack

**Client:** React, Vite, Axios, Socket.io-client  
**Server:** Node.js, Express, Mongoose, Socket.io, dotenv, CORS  

## Prerequisites

Make sure you have [Node.js](https://nodejs.org/en/download/) installed on your machine.

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd <repository-name>
```

### 2. Backend Setup

Open a terminal, navigate to the `backend` directory, and install the dependencies:

```bash
cd backend
npm install
```

Start the backend server:

```bash
node index.js
```
The server usually runs on port 5000 (or whichever is configured in the environment).

### 3. Frontend Setup

Open a **new terminal**, navigate to the `frontend` directory, and install the dependencies:

```bash
cd frontend
npm install
```

Start the Vite development server:

```bash
npm run dev
```

### 4. Run the App

Open your browser and navigate to `http://localhost:5173` (or the port Vite provides) to start using the app.

## Project Structure

```text
.
├── backend/          # Node.js/Express backend server & Socket.io setup
└── frontend/         # React frontend UI
```
