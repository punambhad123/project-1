import React from "react";

const Reports = () => {
  const reports = [
    {
      domain: "google.com",
      reputation: 90,
      last_analysis_stats: {
        malicious: 0,
        suspicious: 0,
        harmless: 95
      },
      timestamp: "2025-12-14 10:32:15"
    },
    {
      domain: "example-phishing.net",
      reputation: -25,
      last_analysis_stats: {
        malicious: 12,
        suspicious: 3,
        harmless: 1
      },
      timestamp: "2025-12-14 09:18:44"
    },
    {
      domain: "cdn.cloudflare.com",
      reputation: 80,
      last_analysis_stats: {
        malicious: 0,
        suspicious: 1,
        harmless: 88
      },
      timestamp: "2025-12-13 21:05:09"
    },
    {
      domain: "random-site.xyz",
      reputation: -10,
      last_analysis_stats: {
        malicious: 4,
        suspicious: 6,
        harmless: 10
      },
      timestamp: "2025-12-13 18:42:55"
    },
    {
      domain: "github.com",
      reputation: 95,
      last_analysis_stats: {
        malicious: 0,
        suspicious: 0,
        harmless: 100
      },
      timestamp: "2025-12-12 14:11:30"
    }
  ];

  return (
    <div className="p-6 min-h-screen bg-white text-black">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Reports</h2>
      </div>

      <div className="p-6 rounded-2xl shadow-lg overflow-x-auto bg-white">
        <table className="w-full text-sm border border-gray-300">
          <thead className="bg-gray-100 text-black uppercase">
            <tr>
              <th className="px-4 py-2 text-left border">Domain</th>
              <th className="px-4 py-2 text-left border">Reputation</th>
              <th className="px-4 py-2 text-left border">Malicious</th>
              <th className="px-4 py-2 text-left border">Suspicious</th>
              <th className="px-4 py-2 text-left border">Harmless</th>
              <th className="px-4 py-2 text-left border">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r, i) => (
              <tr
                key={i}
                className="border hover:bg-gray-100 transition"
              >
                <td className="px-4 py-2 border">
                  {r.domain}
                </td>
                <td className="px-4 py-2 border">
                  {r.reputation}
                </td>
                <td className="px-4 py-2 border">
                  {r.last_analysis_stats.malicious}
                </td>
                <td className="px-4 py-2 border">
                  {r.last_analysis_stats.suspicious}
                </td>
                <td className="px-4 py-2 border">
                  {r.last_analysis_stats.harmless}
                </td>
                <td className="px-4 py-2 border">
                  {r.timestamp}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;
