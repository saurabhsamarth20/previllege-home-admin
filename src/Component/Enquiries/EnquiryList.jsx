// src/pages/admin/Enquiries.jsx
import { useState } from 'react';
import { FaSearch, FaPhone, FaEnvelope, FaUser, FaCalendarAlt, FaFilter } from 'react-icons/fa';

const EnquiryList = () => {
  // Sample enquiry data
  const enquiries = [
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul.sharma@example.com",
      phone: "+91 9876543210",
      property: "Luxury Apartment in Koregaon Park",
      date: "2023-05-18",
      status: "New",
      source: "Website"
    },
    {
      id: 2,
      name: "Priya Patel",
      email: "priya.patel@example.com",
      phone: "+91 8765432109",
      property: "Modern Villa in Baner",
      date: "2023-05-15",
      status: "Contacted",
      source: "Phone"
    },
    {
      id: 3,
      name: "Amit Singh",
      email: "amit.singh@example.com",
      phone: "+91 7654321098",
      property: "Premium Flat in Hinjawadi",
      date: "2023-05-10",
      status: "Follow-up",
      source: "WhatsApp"
    }
  ];

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredEnquiries = enquiries.filter(enquiry => {
    const matchesSearch = 
      enquiry.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      enquiry.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
      enquiry.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      enquiry.phone.includes(searchTerm);
    
    const matchesStatus = statusFilter === 'All' || enquiry.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-[#1A365D]">Enquiries</h1>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search enquiries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#D4AF37] focus:border-[#2C5282]"
            />
          </div>
          <div className="flex items-center">
            <FaFilter className="text-[#1A365D] mr-2" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#D4AF37] focus:border-[#2C5282]"
            >
              <option value="All">All Statuses</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Follow-up">Follow-up</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Enquirer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Contact</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Property</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Source</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredEnquiries.map((enquiry) => (
                <tr key={enquiry.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                        <FaUser className="text-gray-500" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-[#1A365D]">{enquiry.name}</div>
                        <div className="text-sm text-gray-500">{enquiry.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 flex items-center">
                      <FaPhone className="mr-2 text-[#D4AF37]" /> {enquiry.phone}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{enquiry.property}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 flex items-center">
                    <FaCalendarAlt className="mr-2 text-[#D4AF37]" /> {enquiry.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{enquiry.source}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      enquiry.status === 'New' ? 'bg-blue-100 text-blue-800' :
                      enquiry.status === 'Contacted' ? 'bg-green-100 text-green-800' :
                      enquiry.status === 'Follow-up' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {enquiry.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-[#1A365D] hover:text-[#2C5282]">
                        View
                      </button>
                      <button className="text-[#D4AF37] hover:text-[#E8C252]">
                        Contact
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

export default EnquiryList;