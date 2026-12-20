# PulseWatch – Smart API Monitoring & Incident Detection Platform

## Project Description
PulseWatch is a MERN stack-based API monitoring platform that helps users monitor website and API availability, track response times, detect failures, and manage incidents.

## Features
- Add and delete API monitors.
- Automatically check API health at regular intervals.
- Track API status (UP/DOWN).
- Measure API response time.
- Automatically create incidents when an API fails.
- Resolve incidents when the API recovers.
- Track uptime statistics.
- View monitoring history and analytics.
- Dashboard with charts and monitoring information.

## Technologies Used
**Frontend:** React.js, Vite, Recharts, CSS  
**Backend:** Node.js, Express.js  
**Database:** MongoDB Atlas, Mongoose  
**Other Tools:** Axios, node-cron, Git, GitHub, Code0

## Project Architecture

```text
PulseWatch/
├── backend/
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js
- npm
- MongoDB Atlas account

### 1. Clone the Repository

```bash
git clone https://github.com/siddhi1111111/PulseWatch.git
cd PulseWatch
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Testing
The following workflows were manually checked during development:

- Adding and deleting API monitors.
- Checking successful API responses.
- Detecting failed API responses.
- Creating incidents when monitoring checks fail.
- Resolving incidents after API recovery.
- Viewing dashboard analytics and monitoring history.
## Application Screenshots

### Dashboard
![Dashboard](Screenshots/Dashboard.jpeg)

### API Monitors
![API Monitors](Screenshots/API%20Monitors.jpeg)

### Incidents
![Incidents](Screenshots/Incidents.jpeg)

### Analytics
![Analytics](Screenshots/Analyatics%201.jpeg)
![Analytics Details](Screenshots/Analyatics%202.jpeg)

## Known Limitations
- Uptime is calculated using successful checks divided by total checks.
- Monitoring runs at a configured interval.
- The application currently does not include user authentication.
- Automated test coverage and production deployment are not included.

## AI Development Experience – Code0
Code0 VS Code Extension was used during development to assist with understanding and reviewing the project structure.

**Verified Code0 activity:**
1. Project Structure Review – Used Code0 to review the project structure and identify five suggested improvements. The suggestions were reviewed during development.

Additional development and debugging activities were completed independently. Only verified Code0 activities are documented here.

## Future Enhancements
- User authentication and authorization.
- Email notifications for incidents.
- Advanced uptime reports.
- Improved monitoring security.
- Automated backend and frontend tests.

## GitHub Repository
https://github.com/siddhi1111111/PulseWatch

---
Developed as a MERN Stack Software Developer Internship Assessment Project.