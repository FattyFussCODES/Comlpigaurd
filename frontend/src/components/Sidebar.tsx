import Link from 'next/link';
import { Home, BarChart2, Users, CheckSquare, AlertTriangle, Briefcase, FileText, Bell } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="w-64 bg-gray-800 text-white flex flex-col">
      <div className="p-4 border-b border-gray-700">
        <h1 className="text-2xl font-bold">SEBI Compliance</h1>
      </div>
      <nav className="flex-grow p-4">
        <ul>
          <li className="mb-4">
            <Link href="/" className="flex items-center p-2 rounded hover:bg-gray-700">
              <Home className="mr-3" />
              Dashboard
            </Link>
          </li>
          <li className="mb-4">
            <Link href="/transactions" className="flex items-center p-2 rounded hover:bg-gray-700">
              <BarChart2 className="mr-3" />
              Transactions
            </Link>
          </li>
          <li className="mb-4">
            <Link href="/clients" className="flex items-center p-2 rounded hover:bg-gray-700">
              <Users className="mr-3" />
              Clients
            </Link>
          </li>
          <li className="mb-4">
            <Link href="/compliance" className="flex items-center p-2 rounded hover:bg-gray-700">
              <CheckSquare className="mr-3" />
              Compliance
            </Link>
          </li>
          <li className="mb-4">
            <Link href="/risk" className="flex items-center p-2 rounded hover:bg-gray-700">
              <AlertTriangle className="mr-3" />
              Risk Analytics
            </Link>
          </li>
          <li className="mb-4">
            <Link href="/business" className="flex items-center p-2 rounded hover:bg-gray-700">
              <Briefcase className="mr-3" />
              Business
            </Link>
          </li>
          <li className="mb-4">
            <Link href="/reports" className="flex items-center p-2 rounded hover:bg-gray-700">
              <FileText className="mr-3" />
              Reports
            </Link>
          </li>
          <li className="mb-4">
            <Link href="/alerts" className="flex items-center p-2 rounded hover:bg-gray-700">
              <Bell className="mr-3" />
              Alerts
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
