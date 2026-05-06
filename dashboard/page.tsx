import React from 'react';
import './dashboard.css';

const DashboardPage = () => {
  return (
    <div className="dashboard-container">
      <h1>Admin Dashboard</h1>
      <p>Welcome to the admin panel. Here you can manage your application.</p>
      <div className="dashboard-metrics">
        <div className="metric-card">
          <h2>Total Users</h2>
          <p>1200</p>
        </div>
        <div className="metric-card">
          <h2>Active Sessions</h2>
          <p>300</p>
        </div>
        <div className="metric-card">
          <h2>Revenue</h2>
          <p>$45,000</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;