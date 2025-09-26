// src/pages/admin/Properties.jsx
import { Link } from 'react-router-dom';
import { FaEdit, FaTrash, FaEye, FaPlus } from 'react-icons/fa';

const Properties = () => {
  // Sample data
  const properties = [
    {
      id: 1,
      title: "Luxury Apartment in Koregaon Park",
      price: "1.2 Cr",
      type: "Apartment",
      bhk: "3 BHK",
      status: "Available",
      featured: true,
      lastUpdated: "2023-05-15"
    },
    {
      id: 2,
      title: "Modern Villa in Baner",
      price: "2.5 Cr",
      type: "Villa",
      bhk: "4 BHK",
      status: "Available",
      featured: false,
      lastUpdated: "2023-05-10"
    },
    {
      id: 3,
      title: "Premium Flat in Hinjawadi",
      price: "85 Lac",
      type: "Apartment",
      bhk: "2 BHK",
      status: "Sold",
      featured: true,
      lastUpdated: "2023-04-28"
    }
  ];

  const handleDelete = (id) => {
    // Delete logic here
    console.log('Delete property:', id);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-[#1A365D]">Properties</h1>
        <Link 
          to='/admin/properties/add' 
          className="flex items-center px-4 py-2 bg-[#1A365D] text-white rounded-md hover:bg-[#2C5282]"
        >
          <FaPlus className="mr-2" /> Add Property
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Property</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">BHK</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Last Updated</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {properties.map((property) => (
                <tr key={property.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-gray-200 rounded-md"></div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-[#1A365D]">{property.title}</div>
                        {property.featured && (
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-[#D4AF37] text-[#1A365D]">
                            Featured
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{property.type}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{property.bhk}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-[#1A365D]">{property.price}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      property.status === 'Available' ? 'bg-green-100 text-green-800' :
                      property.status === 'Sold' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {property.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{property.lastUpdated}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <Link 
                        to={`/admin/properties/edit/${property.id}`}
                        className="text-[#1A365D] hover:text-[#2C5282]"
                      >
                        <FaEdit className="w-4 h-4" />
                      </Link>
                      <button 
                        onClick={() => handleDelete(property.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <FaTrash className="w-4 h-4" />
                      </button>
                      <Link 
                        to={`/property/${property.id}`} 
                        target="_blank"
                        className="text-gray-500 hover:text-gray-700"
                        title="View on site"
                      >
                        <FaEye className="w-4 h-4" />
                      </Link>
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

export default Properties;