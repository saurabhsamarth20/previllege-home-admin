// src/pages/admin/Projects.jsx
import { Link } from 'react-router-dom';
import { FaEdit, FaTrash, FaEye, FaPlus, FaChartLine } from 'react-icons/fa';


const ProjectList = () => {
  // Sample project data
  const projects = [
    {
      id: 1,
      name: "Prestige Hills",
      location: "Koregaon Park",
      units: 120,
      completion: "Q3 2024",
      status: "Under Construction",
      progress: 65
    },
    {
      id: 2,
      name: "Luxuria Towers",
      location: "Baner",
      units: 80,
      completion: "Q1 2024",
      status: "Under Construction",
      progress: 85
    },
    {
      id: 3,
      name: "Serenity Residences",
      location: "Hinjawadi",
      units: 200,
      completion: "Completed",
      status: "Completed",
      progress: 100
    }
  ];

  const handleDelete = (id) => {
    // Delete logic here
    console.log('Delete project:', id);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-[#1A365D]">Projects</h1>
        <Link 
          to="/admin/projects/add" 
          className="flex items-center px-4 py-2 bg-[#1A365D] text-white rounded-md hover:bg-[#2C5282]"
        >
          <FaPlus className="mr-2" /> Add Project
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Project Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Location</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Units</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Completion</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Progress</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#1A365D] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {projects.map((project) => (
                <tr key={project.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-[#1A365D]">{project.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{project.location}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{project.units}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{project.completion}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div 
                        className={`h-2.5 rounded-full ${
                          project.progress < 30 ? 'bg-red-500' :
                          project.progress < 70 ? 'bg-yellow-500' :
                          'bg-green-500'
                        }`} 
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-500 mt-1">{project.progress}%</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      project.status === 'Completed' ? 'bg-green-100 text-green-800' :
                      project.status === 'On Hold' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {project.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <Link 
                        to={`/admin/projects/edit/${project.id}`}
                        className="text-[#1A365D] hover:text-[#2C5282]"
                      >
                        <FaEdit className="w-4 h-4" />
                      </Link>
                      <button 
                        onClick={() => handleDelete(project.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <FaTrash className="w-4 h-4" />
                      </button>
                      <Link 
                        to={`/admin/projects/stats/${project.id}`}
                        className="text-[#D4AF37] hover:text-[#E8C252]"
                        title="View Stats"
                      >
                        <FaChartLine className="w-4 h-4" />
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

export default ProjectList;