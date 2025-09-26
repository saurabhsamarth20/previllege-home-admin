// src/pages/admin/Dashboard.jsx
import { FaHome, FaBuilding, FaUsers, FaEnvelope } from 'react-icons/fa';
// import { BarChart, PieChart } from '../components/Charts';

const Dashboard = () => {
  // Sample data
  const stats = [
    { title: "Total Properties", value: "124", icon: <FaBuilding className="text-2xl" />, change: "+12%", trend: 'up' },
    { title: "Active Projects", value: "8", icon: <FaHome className="text-2xl" />, change: "+2", trend: 'up' },
    { title: "Registered Users", value: "542", icon: <FaUsers className="text-2xl" />, change: "+24%", trend: 'up' },
    { title: "New Enquiries", value: "23", icon: <FaEnvelope className="text-2xl" />, change: "-3", trend: 'down' }
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#1A365D] mb-6">Dashboard Overview</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <div className="flex justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <p className="text-2xl font-bold text-[#1A365D] mt-1">{stat.value}</p>
                <p className={`text-sm mt-2 ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                  {stat.change} {stat.trend === 'up' ? '↑' : '↓'}
                </p>
              </div>
              <div className="p-3 rounded-full bg-[#1A365D] bg-opacity-10 text-[#1A365D]">
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="font-medium text-[#1A365D] mb-4">Property Views</h3>
          {/* <BarChart /> */}
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="font-medium text-[#1A365D] mb-4">Enquiry Sources</h3>
          {/* <PieChart /> */}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h3 className="font-medium text-[#1A365D] mb-4">Recent Activity</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Activity</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {[1, 2, 3, 4, 5].map((item) => (
                <tr key={item}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Property #{item} updated</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">admin@privilegehomes.com</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item} hour ago</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      Completed
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;