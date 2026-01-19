import React, { useState } from "react";

const ThreatDashboard =()=>{
  const [domain, setDomain] = useState("");
  const [stats, setStats] = useState({
    harmless: 0,
    malicious: 0,
    suspicious: 0,
    undetected: 0
  });
  const [whois, setWhois] = useState("No WHOIS data available");
  const [rawData, setRawData] = useState(null);

  const handleScan = async () => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/scan?domain=${domain}`);
      const data = await response.json();
      console.log(data);

      if (data.last_analysis_stats) {
        setStats(data.last_analysis_stats);
      }

      if (data.whois && data.whois !== "Not available") {
        setWhois(data.whois);
      } else {
        setWhois("No WHOIS data available");
      }

      setRawData(data);
    } catch (error) {
      console.error("Error fetching scan:", error);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Threat Intelligence Dashboard</h2>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="Enter domain to scan"
          className="border p-2 rounded flex-grow"
        />
        <button
          onClick={handleScan}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Scan
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-white shadow rounded text-center">
          <p className="text-gray-500">Malicious</p>
          <p className="text-red-600 text-xl font-bold">{stats.malicious}</p>
        </div>
        <div className="p-4 bg-white shadow rounded text-center">
          <p className="text-gray-500">Suspicious</p>
          <p className="text-yellow-600 text-xl font-bold">{stats.suspicious}</p>
        </div>
        <div className="p-4 bg-white shadow rounded text-center">
          <p className="text-gray-500">Harmless</p>
          <p className="text-green-600 text-xl font-bold">{stats.harmless}</p>
        </div>
        <div className="p-4 bg-white shadow rounded text-center">
          <p className="text-gray-500">Undetected</p>
          <p className="text-gray-700 text-xl font-bold">{stats.undetected}</p>
        </div>
      </div>

      {rawData && (
        <div className="bg-gray-900 text-gray-200 p-4 rounded">
          <h4 className="font-semibold mb-2">Raw API Response</h4>
          <pre className=" whitespace-pre-wrap break-all"> {JSON.stringify(rawData, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default ThreatDashboard;
