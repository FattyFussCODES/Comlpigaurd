"use client";

import { useEffect, useState } from "react";

interface Transaction {
  id: string;
  timestamp: string;
  client: string;
  instrument: string;
  type: "BUY" | "SELL";
  amount: number;
  risk: "Low" | "Medium" | "High";
}

export default function TransactionMonitoring() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("http://127.0.0.1:5000/api/transactions");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setTransactions(result);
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

  const getRiskColor = (risk: "Low" | "Medium" | "High") => {
    switch (risk) {
      case "Low":
        return "bg-green-100 text-green-800";
      case "Medium":
        return "bg-yellow-100 text-yellow-800";
      case "High":
        return "bg-red-100 text-red-800";
    }
  };

  if (error) {
    return <div className="text-red-500">Error fetching data: {error}</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Transaction Monitoring</h1>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">Transaction ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">Timestamp</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">Client</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">Instrument</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">Amount (INR)</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">Risk</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {transactions.map((tx) => (
              <tr key={tx.id}>
                <td className="px-6 py-4 whitespace-nowrap">{tx.id}</td>
                <td className="px-6 py-4 whitespace-nowrap">{tx.timestamp}</td>
                <td className="px-6 py-4 whitespace-nowrap">{tx.client}</td>
                <td className="px-6 py-4 whitespace-nowrap">{tx.instrument}</td>
                <td className="px-6 py-4 whitespace-nowrap">{tx.type}</td>
                <td className="px-6 py-4 whitespace-nowrap">{tx.amount.toLocaleString()}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getRiskColor(tx.risk)}`}>
                    {tx.risk}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
