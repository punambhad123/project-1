import React, { useEffect, useState } from "react";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentThreats, setRecentThreats] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/dashboard")
      .then(res => res.json())
      .then(data => {
        setStats(data.stats);
        setRecentThreats(data.recent_threats);
      });
  }, []);

  if (!stats) return <p>Loading...</p>;

  return (
    <div className="p-6 bg-white text-black min-h-screen">
      <h1 className="text-3xl font-bold mb-6">
        Threat Intelligence Dashboard
      </h1>

      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="border p-4 text-center">
          <p>Total Threats</p>
          <h2>{stats.total_threats}</h2>
        </div>
        <div className="border p-4 text-center">
          <p>Critical Alerts</p>
          <h2>{stats.critical_alerts}</h2>
        </div>
        <div className="border p-4 text-center">
          <p>Resolved</p>
          <h2>{stats.resolved}</h2>
        </div>
        <div className="border p-4 text-center">
          <p>Pending</p>
          <h2>{stats.pending}</h2>
        </div>
      </div>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-2">Domain</th>
            <th className="border px-2">Threat Type</th>
            <th className="border px-2">Severity</th>
            <th className="border px-2">Time</th>
          </tr>
        </thead>
        <tbody>
          {recentThreats.map((t, i) => (
            <tr key={i}>
              <td className="border px-2">{t.domain}</td>
              <td className="border px-2">
                {t.last_analysis_stats?.malicious > 0 ? "Malicious" : "Clean"}
              </td>
              <td className="border px-2">
                {t.last_analysis_stats?.malicious > 0 ? "High" : "Low"}
              </td>
              <td className="border px-2">{t.timestamp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;
