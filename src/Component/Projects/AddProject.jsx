// src/pages/admin/ProjectForm.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaUpload, FaTrash } from 'react-icons/fa';

const ProjectForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);
  
  const [project, setProject] = useState({
    name: '',
    description: '',
    location: '',
    address: '',
    totalUnits: '',
    availableUnits: '',
    startDate: '',
    completionDate: '',
    status: 'Planning',
    amenities: [],
    images: [],
    brochure: null
  });

  const [newAmenity, setNewAmenity] = useState('');

  useEffect(() => {
    if (isEditMode) {
      // Fetch project data for editing
      // setProject(fetchedData);
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProject(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAmenityAdd = () => {
    if (newAmenity.trim() && !project.amenities.includes(newAmenity)) {
      setProject(prev => ({
        ...prev,
        amenities: [...prev.amenities, newAmenity]
      }));
      setNewAmenity('');
    }
  };

  const handleAmenityRemove = (amenity) => {
    setProject(prev => ({
      ...prev,
      amenities: prev.amenities.filter(a => a !== amenity)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Submit logic here
    console.log('Project submitted:', project);
    navigate('/admin/projects');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-[#1A365D]">
          {isEditMode ? 'Edit Project' : 'Add New Project'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Basic Info */}
          <div>
            <h3 className="text-lg font-medium text-[#1A365D] mb-4 border-b pb-2">Project Information</h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-[#1A365D] mb-1">Project Name*</label>
              <input
                type="text"
                name="name"
                value={project.name}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#D4AF37] focus:border-[#2C5282]"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-[#1A365D] mb-1">Description*</label>
              <textarea
                name="description"
                value={project.description}
                onChange={handleChange}
                rows={4}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#D4AF37] focus:border-[#2C5282]"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-[#1A365D] mb-1">Total Units*</label>
                <input
                  type="number"
                  name="totalUnits"
                  value={project.totalUnits}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#D4AF37] focus:border-[#2C5282]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1A365D] mb-1">Available Units*</label>
                <input
                  type="number"
                  name="availableUnits"
                  value={project.availableUnits}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#D4AF37] focus:border-[#2C5282]"
                  required
                />
              </div>
            </div>
          </div>

          {/* Location & Timeline */}
          <div>
            <h3 className="text-lg font-medium text-[#1A365D] mb-4 border-b pb-2">Location & Timeline</h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-[#1A365D] mb-1">Location*</label>
              <input
                type="text"
                name="location"
                value={project.location}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#D4AF37] focus:border-[#2C5282]"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-[#1A365D] mb-1">Address*</label>
              <textarea
                name="address"
                value={project.address}
                onChange={handleChange}
                rows={3}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#D4AF37] focus:border-[#2C5282]"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#1A365D] mb-1">Start Date*</label>
                <input
                  type="date"
                  name="startDate"
                  value={project.startDate}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#D4AF37] focus:border-[#2C5282]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1A365D] mb-1">Completion Date*</label>
                <input
                  type="date"
                  name="completionDate"
                  value={project.completionDate}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#D4AF37] focus:border-[#2C5282]"
                  required
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-[#1A365D] mb-1">Status*</label>
              <select
                name="status"
                value={project.status}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#D4AF37] focus:border-[#2C5282]"
              >
                <option value="Planning">Planning</option>
                <option value="Under Construction">Under Construction</option>
                <option value="Near Completion">Near Completion</option>
                <option value="Completed">Completed</option>
                <option value="On Hold">On Hold</option>
              </select>
            </div>
          </div>
        </div>

        {/* Amenities */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-[#1A365D] mb-4 border-b pb-2">Project Amenities</h3>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.amenities.map((amenity, index) => (
              <span key={index} className="inline-flex items-center px-3 py-1 rounded-full bg-[#1A365D] bg-opacity-10 text-[#1A365D]">
                {amenity}
                <button 
                  type="button"
                  onClick={() => handleAmenityRemove(amenity)}
                  className="ml-2 text-red-500 hover:text-red-700"
                >
                  <FaTrash className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex">
            <input
              type="text"
              value={newAmenity}
              onChange={(e) => setNewAmenity(e.target.value)}
              placeholder="Add amenity"
              className="flex-1 p-3 border border-gray-300 rounded-l-md focus:ring-2 focus:ring-[#D4AF37] focus:border-[#2C5282]"
            />
            <button
              type="button"
              onClick={handleAmenityAdd}
              className="px-4 bg-[#D4AF37] text-white rounded-r-md hover:bg-[#E8C252]"
            >
              Add
            </button>
          </div>
        </div>

        {/* Brochure Upload */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-[#1A365D] mb-4 border-b pb-2">Project Brochure</h3>
          <div className="flex items-center">
            {project.brochure ? (
              <div className="flex items-center p-3 border border-gray-300 rounded-md">
                <span className="text-sm text-[#1A365D] mr-3">{project.brochure.name}</span>
                <button 
                  type="button"
                  onClick={() => setProject(prev => ({...prev, brochure: null}))}
                  className="text-red-500 hover:text-red-700"
                >
                  <FaTrash className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <label className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                <FaUpload className="mr-2 text-[#1A365D]" />
                <span className="text-sm text-[#1A365D]">Upload Project Brochure (PDF)</span>
                <input 
                  type="file" 
                  className="hidden" 
                  accept=".pdf"
                  onChange={(e) => setProject(prev => ({...prev, brochure: e.target.files[0]}))}
                />
              </label>
            )}
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex justify-end space-x-4 border-t pt-6">
          <button
            type="button"
            onClick={() => navigate('/admin/projects')}
            className="px-6 py-2 border border-[#1A365D] text-[#1A365D] rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-[#1A365D] text-white rounded-md hover:bg-[#2C5282]"
          >
            {isEditMode ? 'Update Project' : 'Add Project'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProjectForm;