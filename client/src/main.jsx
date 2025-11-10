import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

// NOTE: We must use the full server URL since it's on a different port (3001)
const API_URL = 'http://localhost:3001';

function App() {
  const [dashboardId, setDashboardId] = useState('dashboard_8');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({});

  // 1. Fetch data for the dashboard UI
  useEffect(() => {
    setLoading(true);
    const queryParams = new URLSearchParams(filters).toString();
    
    fetch(`${API_URL}/api/dashboard-data/${dashboardId}?${queryParams}`)
      .then(res => res.json())
      .then(fetchedData => {
        setData(fetchedData);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch dashboard data:", err);
        setLoading(false);
      });
  }, [dashboardId, filters]);

  // 2. Build the download URL for the button
  const queryParams = new URLSearchParams(filters).toString();
  const downloadUrl = `${API_URL}/api/download-csv/${dashboardId}?${queryParams}`;

  return (
    <div className="container">
      <header>
        <h1>Acme Corp Dashboard</h1>
        
        {/*
          THIS IS THE NEW FEATURE
        */}
        <a href={downloadUrl} download>
          <button className="download-button">
            ⬇ Download CSV
          </button>
        </a>
      </header>
      
      <div className="controls">
        <label>
          Select Dashboard:
          <select value={dashboardId} onChange={(e) => setDashboardId(e.target.value)}>
            <option value="dashboard_8">Revenue (Dashboard 8)</option>
            <option value="dashboard_1">User Actions (Dashboard 1)</option>
          </select>
        </label>
        
        {/* Filters only apply to dashboard_8 for this demo */}
        {dashboardId === 'dashboard_8' && (
          <div>
            <button onClick={() => setFilters({ region: 'South' })}>Filter: South</button>
            <button onClick={() => setFilters({ region: 'East' })}>Filter: East</button>
            <button onClick={() => setFilters({})}>Clear Filters</button>
          </div>
        )}
      </div>

      {/* The original dashboard content */}
      <div className="table-container">
        {loading ? (
          <div>Loading dashboard...</div>
        ) : (
          <table>
            <thead>
              <tr>
                {data.length > 0 && Object.keys(data[0]).map(key => <th key={key}>{key}</th>)}
              </tr>
            </thead>
            <tbody>
              {data.map(row => (
                <tr key={row.id}>
                  {Object.values(row).map((val, i) => <td key={i}>{val}</td>)}
                </tr>
              ))}
              {data.length === 0 && (
                <tr>
                  <td colSpan="100%">No data for this dashboard.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
      {/* The "Café Machine" row will render correctly! */}
    </div>
  );
}

// Mount the app into the page
const mountPoint = document.getElementById('app');
if (mountPoint) {
  createRoot(mountPoint).render(<App />);
}

export default App;
