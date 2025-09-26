// src/pages/admin/Users.jsx
import { useState } from 'react';
import { FaSearch, FaUserPlus, FaUserEdit, FaUserTimes, FaUserShield } from 'react-icons/fa';

const UserList = () => {
  // Sample user data
  const users = [
    {
      id: 1,
      name: "Admin User",
      email: "admin@privilegehomes.com",
      role: "Admin",
      lastLogin: "2023-05-18 14:30",
      status: "Active"
    },
    {
      id: 2,
      name: "Sales Manager",
      email: "sales@privilegehomes.com",
      role: "Sales",
      lastLogin: "2023-05-18 10:15",
      status: "Active"
    },
    {
      id: 3,
      name: "Content Editor",
      email: "content@privilegehomes.com",
      role: "Editor",
      lastLogin: "2023-05-17 16:45",
      status: "Inactive"
    }
  ];

  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-[#1A365D]">Users</h1>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#D4AF37] focus:border-[#2C5282]"
            />
          </div>
          <button className="flex items-center px-4 py-2 bg-[#1A365D] text-white rounded-md hover:bg-[#2C5282]">
            <FaUserPlus className="mr-2" /> Add User
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Last Login</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                        <FaUserShield className={`text-lg ${
                          user.role === 'Admin' ? 'text-[#D4AF37]' : 'text-gray-500'
                        }`} />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-[#1A365D]">{user.name}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      user.role === 'Admin' ? 'bg-[#1A365D] text-[#D4AF37]' :
                      user.role === 'Sales' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.lastLogin}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-[#1A365D] hover:text-[#2C5282]">
                        <FaUserEdit className="w-4 h-4" />
                      </button>
                      <button className="text-red-500 hover:text-red-700">
                        <FaUserTimes className="w-4 h-4" />
                      </button>
                    </div>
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

export default UserList;