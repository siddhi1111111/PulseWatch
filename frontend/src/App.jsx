
import { useEffect, useState } from "react";
import axios from "axios";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";
import "./App.css";

const API = "http://localhost:5000/api/monitors";
const INCIDENT_API = "http://localhost:5000/api/incidents";
const ANALYTICS_API = "http://localhost:5000/api/analytics";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [monitors, setMonitors] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [analytics, setAnalytics] = useState(null);

  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch monitors
  const fetchMonitors = async () => {
    try {
      const res = await axios.get(API);
      setMonitors(res.data.monitors || []);
      setError("");
    } catch {
      setError("Backend connection failed. Check your server.");
    }
  };

  // Fetch incidents
  const fetchIncidents = async () => {
    try {
      const res = await axios.get(INCIDENT_API);
      setIncidents(res.data.incidents || []);
    } catch (err) {
      console.error("Error fetching incidents:", err);
    }
  };

  // Fetch analytics
  const fetchAnalytics = async () => {
    try {
      const res = await axios.get(ANALYTICS_API);
      setAnalytics(res.data.analytics || null);
    } catch (err) {
      console.error("Error fetching analytics:", err);
    }
  };

  // Refresh all data
  const refreshDashboard = async () => {
    await Promise.all([
      fetchMonitors(),
      fetchIncidents(),
      fetchAnalytics(),
    ]);
  };

  useEffect(() => {
    refreshDashboard();

    const timer = setInterval(refreshDashboard, 10000);
    return () => clearInterval(timer);
  }, []);

  // Add monitor
  const addMonitor = async (e) => {
    e.preventDefault();

    if (!name.trim() || !url.trim()) {
      setError("Please enter monitor name and URL.");
      return;
    }

    try {
      setLoading(true);

      await axios.post(API, {
        name: name.trim(),
        url: url.trim(),
      });

      setName("");
      setUrl("");
      setError("");

      await refreshDashboard();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to add monitor.");
    } finally {
      setLoading(false);
    }
  };

  // Delete monitor
  const deleteMonitor = async (id) => {
    if (!window.confirm("Delete this monitor?")) return;

    try {
      await axios.delete(`${API}/${id}`);
      await refreshDashboard();
    } catch {
      setError("Unable to delete monitor.");
    }
  };

  // Dashboard statistics
  const online = monitors.filter((m) => m.status === "UP").length;
  const offline = monitors.filter((m) => m.status === "DOWN").length;
  const openIncidents = incidents.filter((i) => i.status === "OPEN").length;

  const averageResponse = monitors.length
    ? Math.round(
        monitors.reduce((sum, m) => sum + (m.responseTime || 0), 0) /
          monitors.length
      )
    : 0;

  const averageUptime = analytics?.averageUptime ?? 0;

  const formatDate = (date) =>
    date ? new Date(date).toLocaleString() : "Not available";

  // Prepare chart data
  const historyData = [...(analytics?.history || [])]
    .reverse()
    .map((item) => ({
      time: item.checkedAt
        ? new Date(item.checkedAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })
        : "N/A",
      responseTime: item.responseTime || 0,
      availability: item.status === "UP" ? 100 : 0,
      status: item.status,
    }));

  const pageTitles = {
    Dashboard: "Dashboard",
    "API Monitors": "API Monitors",
    Incidents: "Incidents",
    Analytics: "Analytics",
    Settings: "Settings",
  };

  // Monitor table
  const MonitorTable = () => (
    <section className="panel">
      <div className="table-heading">
        <div>
          <h2>API Monitors</h2>
          <p>Your monitored endpoints</p>
        </div>
        <button className="refresh" onClick={refreshDashboard}>
          ↻ Refresh
        </button>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>MONITOR</th>
              <th>URL</th>
              <th>STATUS</th>
              <th>RESPONSE</th>
              <th>LAST CHECKED</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {monitors.map((m) => (
              <tr key={m._id}>
                <td><strong>{m.name}</strong></td>
                <td className="url">{m.url}</td>
                <td>
                  <span className={`status ${(m.status || "pending").toLowerCase()}`}>
                    {m.status}
                  </span>
                </td>
                <td>{m.responseTime || 0} ms</td>
                <td>{formatDate(m.lastChecked)}</td>
                <td>
                  <button
                    className="delete"
                    onClick={() => deleteMonitor(m._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {monitors.length === 0 && (
              <tr>
                <td colSpan="6" className="empty">
                  No monitors added yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );

  // Incidents table
  const IncidentTable = () => (
    <section className="panel">
      <div className="table-heading">
        <div>
          <h2>Incident History</h2>
          <p>API failures and recovery history</p>
        </div>
        <span className="status down">{openIncidents} Open</span>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>MONITOR</th>
              <th>URL</th>
              <th>STATUS</th>
              <th>STARTED AT</th>
              <th>RESOLVED AT</th>
            </tr>
          </thead>
          <tbody>
            {incidents.map((incident) => (
              <tr key={incident._id}>
                <td><strong>{incident.monitorName}</strong></td>
                <td className="url">{incident.url}</td>
                <td>
                  <span
                    className={`status ${
                      incident.status === "OPEN" ? "down" : "up"
                    }`}
                  >
                    {incident.status}
                  </span>
                </td>
                <td>{formatDate(incident.startedAt)}</td>
                <td>{formatDate(incident.resolvedAt)}</td>
              </tr>
            ))}
            {incidents.length === 0 && (
              <tr>
                <td colSpan="5" className="empty">
                  No incidents found. All good!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );

  // Add monitor form
  const AddMonitorForm = () => (
    <section className="panel">
      <h2>Add New Monitor</h2>
      <form onSubmit={addMonitor} className="monitor-form">
        <input
          placeholder="Monitor Name (e.g. Google API)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button disabled={loading}>
          {loading ? "Adding..." : "+ Add Monitor"}
        </button>
      </form>
    </section>
  );

  // Statistics cards
  const Statistics = () => (
    <section className="stats">
      <div className="stat">
        <p>Total Monitors</p>
        <h2>{monitors.length}</h2>
      </div>
      <div className="stat">
        <p>Online</p>
        <h2 className="green">{online}</h2>
      </div>
      <div className="stat">
        <p>Offline</p>
        <h2 className="red">{offline}</h2>
      </div>
      <div className="stat">
        <p>Average Response</p>
        <h2>{averageResponse} <small>ms</small></h2>
      </div>
    </section>
  );

  // Analytics page
  const AnalyticsPage = () => (
    <>
      <section className="analytics-stats">
        <div className="analytics-card">
          <p>Average Uptime</p>
          <h2>{averageUptime}%</h2>
        </div>
        <div className="analytics-card">
          <p>Total Incidents</p>
          <h2>{analytics?.totalIncidents ?? incidents.length}</h2>
        </div>
        <div className="analytics-card">
          <p>Open Incidents</p>
          <h2 className="red">{analytics?.openIncidents ?? openIncidents}</h2>
        </div>
        <div className="analytics-card">
          <p>Resolved Incidents</p>
          <h2 className="green">{analytics?.resolvedIncidents ?? 0}</h2>
        </div>
      </section>

      <section className="chart-grid">
        <div className="panel chart-panel">
          <h2>Response Time History</h2>
          <p>API response time in milliseconds</p>
          {historyData.length > 0 ? (
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={historyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="responseTime"
                    name="Response Time (ms)"
                    stroke="#2563eb"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="chart-empty">
              No monitoring history yet. Wait for the next API check.
            </div>
          )}
        </div>

        <div className="panel chart-panel">
          <h2>API Availability</h2>
          <p>Successful checks versus failed checks</p>
          {historyData.length > 0 ? (
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={historyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Bar
                    dataKey="availability"
                    name="Availability (%)"
                    fill="#16a34a"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="chart-empty">
              Availability chart will appear after monitoring checks.
            </div>
          )}
        </div>
      </section>

      <section className="panel">
        <div className="table-heading">
          <div>
            <h2>Monitoring History</h2>
            <p>Latest recorded API checks</p>
          </div>
          <button className="refresh" onClick={refreshDashboard}>
            ↻ Refresh
          </button>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>CHECKED AT</th>
                <th>STATUS</th>
                <th>RESPONSE TIME</th>
              </tr>
            </thead>
            <tbody>
              {[...(analytics?.history || [])].map((item) => (
                <tr key={item._id}>
                  <td>{formatDate(item.checkedAt)}</td>
                  <td>
                    <span className={`status ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>{item.responseTime} ms</td>
                </tr>
              ))}
              {(!analytics?.history || analytics.history.length === 0) && (
                <tr>
                  <td colSpan="3" className="empty">
                    No history available yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>Pulse<span>Watch</span></h2>
        <p>MONITORING</p>

        {["Dashboard", "API Monitors", "Incidents", "Analytics", "Settings"].map(
          (page) => (
            <button
              key={page}
              className={`nav-item ${activePage === page ? "active" : ""}`}
              onClick={() => setActivePage(page)}
            >
              {page === "Dashboard" && "▦ "}
              {page === "API Monitors" && "◉ "}
              {page === "Incidents" && "⚠ "}
              {page === "Analytics" && "▤ "}
              {page === "Settings" && "⚙ "}
              {page}
            </button>
          )
        )}

        <div className="sidebar-bottom">Smart API Monitoring</div>
      </aside>

      <main className="main">
        <header>
          <div>
            <h1>{pageTitles[activePage]}</h1>
            <p>Monitor your APIs and track their performance.</p>
          </div>
          <span className="live">● System Dashboard</span>
        </header>

        {error && <div className="error">{error}</div>}

        {activePage === "Dashboard" && (
          <>
            <Statistics />
            <AddMonitorForm />
            <MonitorTable />
            <IncidentTable />
          </>
        )}

        {activePage === "API Monitors" && (
          <>
            <Statistics />
            <AddMonitorForm />
            <MonitorTable />
          </>
        )}

        {activePage === "Incidents" && (
          <>
            <section className="stats">
              <div className="stat">
                <p>Total Incidents</p>
                <h2>{incidents.length}</h2>
              </div>
              <div className="stat">
                <p>Open Incidents</p>
                <h2 className="red">{openIncidents}</h2>
              </div>
              <div className="stat">
                <p>Resolved Incidents</p>
                <h2 className="green">
                  {incidents.filter((i) => i.status === "RESOLVED").length}
                </h2>
              </div>
            </section>
            <IncidentTable />
          </>
        )}

        {activePage === "Analytics" && <AnalyticsPage />}

        {activePage === "Settings" && (
          <section className="panel">
            <h2>Settings</h2>
            <p>PulseWatch monitoring settings.</p>
            <p>Automatic monitoring interval: 1 minute</p>
            <p>Dashboard refresh interval: 10 seconds</p>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
