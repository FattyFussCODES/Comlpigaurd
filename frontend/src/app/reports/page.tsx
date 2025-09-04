"use client";

import { useEffect, useState } from "react";
import { FileText } from "lucide-react";

interface Report {
  id: string;
  name: string;
  date: string;
}

export default function Reports() {
  const [reports, setReports] = useState<Report[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("http://127.0.0.1:5000/api/reports");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setReports(result);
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

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Reports & Analytics</h1>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <ul className="divide-y divide-gray-200">
          {reports.map((report) => (
            <li key={report.id} className="py-4 flex justify-between items-center">
              <div className="flex items-center">
                <FileText className="mr-4 text-black" />
                <div>
                  <p className="font-semibold text-black">{report.name}</p>
                  <p className="text-sm text-black">Generated on: {report.date}</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                Download
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
