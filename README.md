# PulseWatch – Smart API Monitoring & Incident Detection Platform

## 1. Project Description

PulseWatch is a MERN stack-based API monitoring platform that helps users monitor website and API availability, track response times, detect failures, and manage incidents.

It provides a dashboard to view API health status, monitoring history, uptime statistics, and performance analytics.

## 2. Features

- Add and delete API monitors.
- Automatically check API health at regular intervals.
- Track API status (UP/DOWN).
- Measure API response time.
- Automatically create incidents when an API fails.
- Resolve incidents when an API recovers.
- Track uptime statistics.
- View monitoring history and analytics.
- Dashboard with charts and monitoring information.

## 3. Technologies Used

**Frontend:** React.js, Vite, Recharts, CSS

**Backend:** Node.js, Express.js

**Database:** MongoDB Atlas, Mongoose

**Other Tools:** Axios, node-cron, Git, GitHub, Code0 VS Code Extension

## 4. Project Architecture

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
├── Screenshots/
│   ├── Dashboard.jpeg
│   ├── API Monitors.jpeg
│   ├── Incidents.jpeg
│   ├── Analyatics 1.jpeg
│   └── Analyatics 2.jpeg
│
└── README.md
```

## 5. Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/siddhi1111111/PulseWatch.git
cd PulseWatch
```

### Step 2: Backend Setup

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

### Step 3: Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 6. Testing

The following workflows were manually tested during development:

- Adding and deleting API monitors.
- Checking successful API responses.
- Detecting failed API responses.
- Creating incidents when monitoring checks fail.
- Resolving incidents after API recovery.
- Viewing dashboard analytics and monitoring history.
- Checking MongoDB database connectivity.

## 7. Application Screenshots

### Dashboard

![Dashboard](Screenshots/Dashboard.jpeg)

### API Monitors

![API Monitors](Screenshots/API%20Monitors.jpeg)

### Incidents

![Incidents](Screenshots/Incidents.jpeg)

### Analytics

![Analytics](Screenshots/Analyatics%201.jpeg)

![Analytics Details](Screenshots/Analyatics%202.jpeg)

## 8. Known Limitations

- Uptime is calculated using successful checks divided by total checks.
- Monitoring runs at a configured interval.
- The application currently does not include user authentication.
- Automated test coverage is not included.
- Production deployment is not included.
- Additional security hardening is required before production use.

## 9. AI Development Experience – Code0

The Code0 VS Code Extension was used during development to assist with understanding and reviewing different parts of the PulseWatch application.

### Code0 Development Activities

**1. Project Structure Review**

Used Code0 to review the project structure and identify five suggested improvements. The suggestions were reviewed during development.

**2. API Monitor Review**

Used Code0 to review API monitor creation and deletion, input validation, error handling, and API responses. Monitor creation and deletion workflows were manually tested.

**3. Backend Review**

Used Code0 to review MongoDB database models, API routes, schema validation, and database operations. Database connectivity and monitoring operations were independently checked.

**4. Frontend Review**

Used Code0 to review React API integration, loading states, error handling, dashboard data display, and component structure. Dashboard and monitoring workflows were manually tested.

Code0 was used as a development assistance and review tool. Its suggestions were considered alongside independent development and manual testing.

## 10. Future Enhancements

- User authentication and authorization.
- Email notifications for incidents.
- Advanced uptime reports.
- Improved monitoring security.
- Automated backend and frontend tests.
- Cloud deployment.

## 11. GitHub Repository

[PulseWatch – GitHub Repository](https://github.com/siddhi1111111/PulseWatch)

---

**Developed as a MERN Stack Software Developer Internship Assessment Project.**