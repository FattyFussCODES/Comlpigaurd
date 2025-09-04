"use client";

import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface DashboardData {
  complianceScore: number;
  dailyTransactionVolume: number;
  activeAlerts: number;
  riskLevel: string;
  transactionTrend: number[];
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("http://127.0.0.1:5000/api/dashboard");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setData(result);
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

  if (error) {
    return <div className="text-red-500">Error fetching data: {error}</div>;
  }

  if (!data) {
    return <div>Loading...</div>;
  }

  const getComplianceColor = (score: number) => {
    if (score > 90) return "text-green-500";
    if (score > 75) return "text-yellow-500";
    return "text-red-500";
  };

  const chartData = {
    labels: ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"],
    datasets: [
      {
        label: "Transaction Volume (in Cr)",
        data: data.transactionTrend,
        fill: false,
        borderColor: "rgb(75, 192, 192)",
        tension: 0.1,
      },
    ],
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-black">Compliance Score</h2>
          <p className={`text-5xl font-bold ${getComplianceColor(data.complianceScore)}`}>
            {data.complianceScore}%
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-black">Daily Transaction Volume</h2>
          <p className="text-5xl font-bold text-black">
            ₹{(data.dailyTransactionVolume / 10000000).toFixed(2)} Cr
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-black">Active Alerts</h2>
          <p className="text-5xl font-bold text-red-500">{data.activeAlerts}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-black">Risk Level</h2>
          <p className="text-5xl font-bold text-yellow-500">{data.riskLevel}</p>
        </div>
      </div>
      <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-lg font-semibold text-black mb-4">Transaction Trend (Last 7 Days)</h2>
        <Line data={chartData} />
      </div>
    </div>
  );
}

