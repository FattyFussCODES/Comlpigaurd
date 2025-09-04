"use client";

import { useEffect, useState } from "react";

interface Alert {
  id: string;
  type: string;
  severity: "High" | "Medium" | "Low";
  timestamp: string;
  details: string;
}

export default function Alerts() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("http://127.0.0.1:5000/api/alerts");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setAlerts(result);
      } catch (e) {
        if (e instanceof Error) {
          setError(e.message);
        } else {
          setError("An unknown error occurred");
        }
      }
    }

    fetchData();
  }, []);

  const getSeverityColor = (severity: string) => {
    if (severity === "High") return "bg-red-100 text-red-800";
    if (severity === "Medium") return "bg-yellow-100 text-yellow-800";
    return "bg-green-100 text-green-800";
  };

  if (error) {
    return <div className="text-red-500">Error fetching data: {error}</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Alerts & Notifications</h1>
      <div className="space-y-4">
        {alerts.map((alert) => (
          <div key={alert.id} className={`p-4 rounded-lg shadow-md ${getSeverityColor(alert.severity)}`}>
            <div className="flex justify-between">
              <p className="font-bold">{alert.type}</p>
              <p className="text-sm">{alert.timestamp}</p>
            </div>
            <p>{alert.details}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
