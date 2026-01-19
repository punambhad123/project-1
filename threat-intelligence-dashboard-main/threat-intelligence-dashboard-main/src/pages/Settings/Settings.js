import React from "react";

const Settings = () => {
  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6 bg-white text-black min-h-screen">
      <h1 className="text-3xl font-bold">Settings</h1>

      <div className="border rounded-xl p-6 space-y-4 shadow">
        <h2 className="text-xl font-semibold">Profile Settings</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            className="border rounded-lg px-3 py-2"
            value="admin"
            readOnly
          />
          <input
            className="border rounded-lg px-3 py-2"
            value="Admin"
            readOnly
          />
        </div>

        <button className="border px-4 py-2 rounded-lg">
          Change Password
        </button>
      </div>

      <div className="border rounded-xl p-6 space-y-4 shadow">
        <h2 className="text-xl font-semibold">API Keys</h2>

        <input
          type="password"
          placeholder="VirusTotal API Key"
          className="border rounded-lg px-3 py-2 w-full"
        />

        <input
          type="password"
          placeholder="Shodan API Key"
          className="border rounded-lg px-3 py-2 w-full"
        />

        <button className="border px-4 py-2 rounded-lg">
          Save API Keys
        </button>
      </div>

      <div className="border rounded-xl p-6 space-y-4 shadow">
        <h2 className="text-xl font-semibold">Threat Feed Preferences</h2>

        <div className="flex items-center justify-between py-2">
          <span>IP Reputation</span>
          <input type="checkbox" checked readOnly />
        </div>

        <div className="flex items-center justify-between py-2">
          <span>Domain Reputation</span>
          <input type="checkbox" checked readOnly />
        </div>

        <div className="flex items-center justify-between py-2">
          <span>Hash Lookup</span>
          <input type="checkbox" readOnly />
        </div>

        <button className="border px-4 py-2 rounded-lg">
          Save Feed Settings
        </button>
      </div>

      <div className="border rounded-xl p-6 space-y-4 shadow">
        <h2 className="text-xl font-semibold">System Settings</h2>

        <input
          type="number"
          className="border rounded-lg px-3 py-2 w-full"
          value="5"
          readOnly
        />

        <div className="flex items-center justify-between py-2">
          <span>Enable Notifications</span>
          <input type="checkbox" checked readOnly />
        </div>

        <button className="border px-4 py-2 rounded-lg">
          Save System Settings
        </button>
      </div>

      <div className="border rounded-xl p-6 space-y-2 shadow">
        <h2 className="text-xl font-semibold">About</h2>
        <p>Threat Intelligence Dashboard v1.0</p>
        <p>Server Status: Online</p>
        <p>Database: Connected</p>
      </div>
    </div>
  );
};

export default Settings;
