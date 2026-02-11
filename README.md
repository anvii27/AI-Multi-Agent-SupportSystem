# AI-Powered Customer Support System (Multi-Agent Architecture)

This project is a fullstack AI-powered customer support system built as part of a fullstack engineering assessment.  
It demonstrates a **multi-agent architecture**, clean backend design, and a minimal but realistic frontend UI.

The system analyzes incoming user queries, routes them to specialized agents (Support, Order, Billing), and maintains conversational context for accurate responses.

---

## Tech Stack

### Backend
- **Hono (TypeScript)** – lightweight, modern web framework
- **Node.js**
- **Controller–Service pattern**
- **Middleware-based error handling**
- **Rate limiting**
- **Streaming responses**
- **Mock in-memory database (seeded data)**

### Frontend
- **React + TypeScript**
- **Vite**
- Minimal UI with soft colors and clear layout

---

## Architecture Overview

### High-level Flow

1. Client sends a chat message
2. Router Agent analyzes intent
3. Message is delegated to the appropriate sub-agent
4. Sub-agent uses tools (mock database, conversation history)
5. Response is returned (optionally streamed)
6. Conversation and messages are persisted

---

## Multi-Agent System

### Router Agent
- Analyzes incoming user queries
- Classifies intent (`support`, `order`, `billing`)
- Delegates to the appropriate sub-agent
- Handles fallback for unknown intents

### Sub-Agents

#### Support Agent
- Handles general support queries and FAQs
- Uses conversation history as context

#### Order Agent
- Handles order status and tracking
- Fetches order details from mock database

#### Billing Agent
- Handles payments, refunds, and invoice queries
- Fetches billing information from mock database

Each agent:
- Has a single responsibility
- Is isolated from HTTP concerns
- Returns a structured response

---

## API Routes

### Chat
POST /api/chat/message
POST /api/chat/messages/stream
GET /api/chat/conversations
GET /api/chat/conversations/:id
DELETE /api/chat/conversations/:id


### Agents
GET /api/agents
GET /api/agents/:type/capabilities


### Health
GET /health


---

## Bonus Features Implemented

- ✅ Rate limiting middleware on chat routes
- ✅ Streaming responses with typing indicator
- ✅ Centralized error-handling middleware
- ✅ Clean separation of controller and service layers

---

## Setup Instructions

### Prerequisites
- Node.js (v18+ recommended)
- npm

---

### 1️⃣ Clone the repository

```bash
git clone <your-repo-url>
cd AI-Multi-Agent-SupportSystem 

---

### 2️⃣ Backend setup

cd backend
npm install
npm run dev

Backend runs on:
http://localhost:3000

----

### 3️⃣ Frontend setup
Open a new terminal:
cd frontend
npm install
npm run dev

Frontend runs on:
http://localhost:5173
