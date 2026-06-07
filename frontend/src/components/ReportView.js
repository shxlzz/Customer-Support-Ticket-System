import React, { useState, useEffect } from 'react';
import { reports } from '../services/api';

const ReportView = () => {
  const [summary, setSummary] = useState(null);
  const [byPriority, setByPriority] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    setLoading(true);
    setError('');
    try {
      const [summaryData, priorityData, metricsData] = await Promise.all([
        reports.getSummary(),
        reports.getByPriority(),
        reports.getMetrics(),
      ]);
      setSummary(summaryData);
      setByPriority(priorityData);
      setMetrics(metricsData);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  if (loading) return <div className="loading">Loading reports...</div>;

  return (
    <div className="container">
      <h2>Ticket Reports</h2>
      {error && <div className="error">{error}</div>}

      <div className="dashboard-grid">
        <div className="stat-card">
          <div className="stat-label">Total Tickets</div>
          <div className="stat-number">{metrics?.totalTickets || 0}</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Open</div>
          <div className="stat-number" style={{ color: '#e74c3c' }}>
            {summary?.Open || 0}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">In Progress</div>
          <div className="stat-number" style={{ color: '#f39c12' }}>
            {summary?.['In Progress'] || 0}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Closed</div>
          <div className="stat-number" style={{ color: '#27ae60' }}>
            {summary?.Closed || 0}
          </div>
        </div>
      </div>

      <div style={{ marginTop: '30px' }}>
        <h3>By Priority</h3>
        <div className="dashboard-grid">
          <div className="stat-card">
            <div className="stat-label">High Priority</div>
            <div className="stat-number" style={{ color: '#e74c3c' }}>
              {byPriority?.High || 0}
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-label">Medium Priority</div>
            <div className="stat-number" style={{ color: '#f39c12' }}>
              {byPriority?.Medium || 0}
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-label">Low Priority</div>
            <div className="stat-number" style={{ color: '#3498db' }}>
              {byPriority?.Low || 0}
            </div>
          </div>
        </div>
      </div>

      <button className="btn-primary" onClick={fetchReports} style={{ marginTop: '30px' }}>
        Refresh Reports
      </button>
    </div>
  );
};

export default ReportView;
