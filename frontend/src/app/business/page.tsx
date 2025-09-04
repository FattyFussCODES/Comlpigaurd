"use client";

import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface BusinessData {
  monthlyRevenue: number;
  clientGrowth: number;
  operationalCost: number;
}

export default function BusinessAssessment() {
  const [businessData, setBusinessData] = useState<BusinessData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("http://127.0.0.1:5000/api/business");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setBusinessData(result);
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

  if (!businessData) {
    return <div>Loading...</div>;
  }

  const barChartData = {
    labels: ["Monthly Revenue", "Operational Cost"],
    datasets: [
      {
        label: "Amount (in INR)",
        data: [businessData.monthlyRevenue, businessData.operationalCost],
        backgroundColor: [
          "rgba(75, 192, 192, 0.6)",
          "rgba(255, 99, 132, 0.6)",
        ],
      },
    ],
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Business Assessment</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-black">Client Growth Rate</h2>
          <p className="text-4xl font-bold text-green-500">
            +{(businessData.clientGrowth * 100).toFixed(0)}%
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-black">Net Profit</h2>
          <p className="text-4xl font-bold text-blue-500">
            ₹{(businessData.monthlyRevenue - businessData.operationalCost).toLocaleString()}
          </p>
        </div>
      </div>
      <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-lg font-semibold text-black mb-4">Financial Overview</h2>
        <Bar data={barChartData} />
      </div>
    </div>
  );
}
