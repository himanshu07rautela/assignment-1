
# Alerting & Notification Platform

A lightweight, modular backend for managing alerts and notifications in organizations. Built with Node.js, Express, and MongoDB.

## Features
- **Admin:** Create, update, list alerts; configure visibility (org/team/user); manage reminders
- **User:** Fetch alerts, mark as read/unread, snooze alerts
- **Reminder Logic:** Reminders every 2 hours until snoozed/expired, resets next day
- **Analytics:** System-wide metrics endpoint

## Tech Stack
- Node.js
- Express.js
- MongoDB (Atlas)
- Mongoose

## Project Structure
- `models/` — Mongoose data models (Alert, User, Team, etc.)
- `controllers/` — Business logic for API endpoints
- `routes/` — Express route definitions
- `services/` — Notification delivery, reminders, analytics
- `utils/` — Helper functions, design patterns
- `app.js` — Main Express app
- `.env` — Environment variables (MongoDB URI, PORT)

## Setup & Usage
1. Clone the repo:
   ```cmd
   git clone <your-repo-url>
   cd ass 1
   ```
2. Add your MongoDB URI and PORT to `.env`:
   ```env
   MONGO_URI=your_mongodb_uri
   PORT=3000
   ```
3. Install dependencies:
   ```cmd
   npm install
   ```
4. Start the server:
   ```cmd
   npm start
   ```
5. Test endpoints using Postman, curl, or any HTTP client.

## API Endpoints

### Admin
- `POST /api/admin/alerts` — Create alert
- `PUT /api/admin/alerts/:id` — Update alert
- `GET /api/admin/alerts` — List all alerts

### User
- `GET /api/user/alerts?userId=...` — Fetch alerts for user
- `POST /api/user/alerts/read-unread` — Mark alert as read/unread
- `POST /api/user/alerts/snooze` — Snooze alert for the day

### Analytics
- `GET /api/analytics` — System-wide alert metrics

## Environment & Security
- Store secrets (MongoDB URI, etc.) in `.env` (never commit to GitHub)
- `.gitignore` excludes `.env` and `node_modules`

## Extensibility & Patterns
- Strategy Pattern for notification channels
- Observer Pattern for user subscriptions
- State Pattern for snooze/read/unread logic

## Contribution
1. Fork the repo and create a feature branch
2. Make changes and submit a pull request
3. Follow code style and add documentation/comments

## License
MIT
