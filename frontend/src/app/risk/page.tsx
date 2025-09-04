"use client";

import { useEffect, useState } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

interface RiskData {
  portfolioRisk: string;
  concentrationRisk: { [key: string]: number };
  stressTest: string;
}

export default function RiskAnalytics() {
  const [riskData, setRiskData] = useState<RiskData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("http://127.0.0.1:5000/api/risk");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setRiskData(result);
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

  if (!riskData) {
    return <div>Loading...</div>;
  }

  const pieChartData = {
    labels: Object.keys(riskData.concentrationRisk),
    datasets: [
      {
        data: Object.values(riskData.concentrationRisk),
        backgroundColor: [
          "rgba(255, 99, 132, 0.6)",
          "rgba(54, 162, 235, 0.6)",
          "rgba(255, 206, 86, 0.6)",
          "rgba(75, 192, 192, 0.6)",
        ],
      },
    ],
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Risk Analytics</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-black">Portfolio Risk</h2>
          <p className="text-4xl font-bold text-yellow-500">{riskData.portfolioRisk}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-black">Stress Test Result</h2>
          <p className="text-4xl font-bold text-green-500">{riskData.stressTest}</p>
        </div>
      </div>
      <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-lg font-semibold text-black mb-4">Concentration Risk</h2>
        <div className="w-full h-96 flex items-center justify-center">
          <Pie data={pieChartData} />
        </div>
      </div>
    </div>
  );
}
