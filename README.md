# Suprava Maharjan — Portfolio

A full-stack portfolio website with an AI-powered chatbot.

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | HTML, CSS, Vanilla JS |
| Backend | Express.js (serves static files, contact form, built-in chatbot) |
| AI Chat (optional) | Separate Python FastAPI backend (see below) |

## Project Structure

```
portfolio/
├── server.js          # Express server + built-in SSE chatbot
├── package.json
└── public/
    ├── index.html     # Full portfolio UI
    ├── style.css      # Advanced dark-theme CSS
    └── app.js         # Frontend logic + streaming chatbox
```

## Features

- 🎨 Advanced dark UI — particle canvas, orbiting icons, scroll reveal animations
- 💬 AI chatbox with **SSE streaming** word-by-word typewriter effect
- 📬 Contact form with backend storage
- 🌙 Light / Dark theme toggle
- 📱 Fully responsive

## Running Locally

```bash
npm install
node server.js
# → http://localhost:3000
```

## Chatbot API

The chatbot is built into the Node server — no Python required to run locally.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/chat/suggestions` | Suggested questions |
| POST | `/api/chat/stream` | SSE streaming response |
| GET | `/api/portfolio` | Portfolio data |
| POST | `/api/message` | Contact form |

## Python AI Backend (separate repo)

For full Gemini AI responses, a separate FastAPI backend can be connected.
Set `CHAT_BASE` in `public/app.js` to point to your deployed Python backend URL.

> Chatbot architecture inspired by [pranavdahal/portfolio-chatbot](https://github.com/pranavdahal/portfolio-chatbot)
