import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  FaTachometerAlt, FaHome, FaBuilding, 
  FaList, FaUsers, FaEnvelope, FaCog, FaSignOutAlt, 
  FaSearch
} from 'react-icons/fa';

const AdminLayout = () => {
    
  const location = useLocation();

  const navItems = [
    { path: '/', icon: <FaTachometerAlt />, label: 'Dashboard' },
    { path: '/admin/properties', icon: <FaHome />, label: 'Properties' },
    { path: '/admin/projects', icon: <FaBuilding />, label: 'Projects' },
    { path: '/admin/enquiries', icon: <FaEnvelope />, label: 'Enquiries' },
    { path: '/admin/users', icon: <FaUsers />, label: 'Users' },
    { path: '/admin/settings', icon: <FaCog />, label: 'Settings' },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-primary text-white shadow-lg">
        <div className="p-4 border-b border-primary-light">
          <h1 className="text-xl font-bold">Privilege Homes Admin</h1>
        </div>
        <nav className="p-4">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center p-3 rounded-lg transition-colors ${location.pathname === item.path ? 'bg-secondary text-white' : 'hover:bg-primary-light'}`}
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="p-4 border-t border-primary-light mt-auto">
          <button className="flex items-center w-full p-3 text-red-100 hover:bg-red-500 rounded-lg">
            <FaSignOutAlt className="mr-3" />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <header className="bg-white shadow-sm p-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">
            {navItems.find(item => item.path === location.pathname)?.label || 'Dashboard'}
          </h2>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <FaSearch className="text-gray-400" />
              </span>
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
              />
            </div>
            <div className="w-10 h-10 rounded-full bg-gray-300"></div>
          </div>
        </header>
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;