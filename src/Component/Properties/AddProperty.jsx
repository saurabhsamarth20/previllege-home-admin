// src/pages/admin/PropertyForm.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaUpload, FaTrash } from 'react-icons/fa';

const PropertyForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);
  
  const [property, setProperty] = useState({
    title: '',
    description: '',
    price: '',
    type: 'Apartment',
    bhk: '2 BHK',
    area: '',
    location: '',
    address: '',
    amenities: [],
    images: [],
    featured: false,
    status: 'Available'
  });

  const [newAmenity, setNewAmenity] = useState('');
  const [uploadingImages, setUploadingImages] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      // Fetch property data for editing
      // setProperty(fetchedData);
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProperty(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAmenityAdd = () => {
    if (newAmenity.trim() && !property.amenities.includes(newAmenity)) {
      setProperty(prev => ({
        ...prev,
        amenities: [...prev.amenities, newAmenity]
      }));
      setNewAmenity('');
    }
  };

  const handleAmenityRemove = (amenity) => {
    setProperty(prev => ({
      ...prev,
      amenities: prev.amenities.filter(a => a !== amenity)
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setUploadingImages(true);
    
    // Simulate upload
    setTimeout(() => {
      const newImages = files.map(file => ({
        url: URL.createObjectURL(file),
        name: file.name
      }));
      
      setProperty(prev => ({
        ...prev,
        images: [...prev.images, ...newImages]
      }));
      setUploadingImages(false);
    }, 1000);
  };

  const handleImageRemove = (index) => {
    setProperty(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Submit logic here
    console.log('Property submitted:', property);
    navigate('/admin/properties');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-[#1A365D]">
          {isEditMode ? 'Edit Property' : 'Add New Property'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Basic Info */}
          <div>
            <h3 className="text-lg font-medium text-[#1A365D] mb-4 border-b pb-2">Basic Information</h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-[#1A365D] mb-1">Property Title*</label>
              <input
                type="text"
                name="title"
                value={property.title}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#D4AF37] focus:border-[#2C5282]"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-[#1A365D] mb-1">Description*</label>
              <textarea
                name="description"
                value={property.description}
                onChange={handleChange}
                rows={4}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#D4AF37] focus:border-[#2C5282]"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-[#1A365D] mb-1">Price*</label>
                <input
                  type="text"
                  name="price"
                  value={property.price}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#D4AF37] focus:border-[#2C5282]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1A365D] mb-1">Area*</label>
                <input
                  type="text"
                  name="area"
                  value={property.area}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#D4AF37] focus:border-[#2C5282]"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#1A365D] mb-1">Type*</label>
                <select
                  name="type"
                  value={property.type}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#D4AF37] focus:border-[#2C5282]"
                >
                  <option value="Apartment">Apartment</option>
                  <option value="Villa">Villa</option>
                  <option value="Plot">Plot</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1A365D] mb-1">BHK*</label>
                <select
                  name="bhk"
                  value={property.bhk}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#D4AF37] focus:border-[#2C5282]"
                >
                  <option value="1 BHK">1 BHK</option>
                  <option value="2 BHK">2 BHK</option>
                  <option value="3 BHK">3 BHK</option>
                  <option value="4 BHK">4 BHK</option>
                  <option value="4+ BHK">4+ BHK</option>
                </select>
              </div>
            </div>
          </div>

          {/* Location & Status */}
          <div>
            <h3 className="text-lg font-medium text-[#1A365D] mb-4 border-b pb-2">Location & Status</h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-[#1A365D] mb-1">Location*</label>
              <input
                type="text"
                name="location"
                value={property.location}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#D4AF37] focus:border-[#2C5282]"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-[#1A365D] mb-1">Address*</label>
              <textarea
                name="address"
                value={property.address}
                onChange={handleChange}
                rows={3}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#D4AF37] focus:border-[#2C5282]"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-[#1A365D] mb-1">Status*</label>
              <select
                name="status"
                value={property.status}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#D4AF37] focus:border-[#2C5282]"
              >
                <option value="Available">Available</option>
                <option value="Sold">Sold</option>
                <option value="Reserved">Reserved</option>
                <option value="Under Construction">Under Construction</option>
              </select>
            </div>

            <div className="flex items-center mb-4">
              <input
                type="checkbox"
                id="featured"
                name="featured"
                checked={property.featured}
                onChange={handleChange}
                className="h-4 w-4 text-[#D4AF37] focus:ring-[#D4AF37] border-gray-300 rounded"
              />
              <label htmlFor="featured" className="ml-2 block text-sm text-[#1A365D]">
                Mark as Featured Property
              </label>
            </div>
          </div>
        </div>

        {/* Amenities */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-[#1A365D] mb-4 border-b pb-2">Amenities</h3>
          <div className="flex flex-wrap gap-2 mb-4">
            {property.amenities.map((amenity, index) => (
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

        {/* Images */}
        <div className="mb-8">
          <h3 className="text-lg font-medium text-[#1A365D] mb-4 border-b pb-2">Images</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-4">
            {property.images.map((image, index) => (
              <div key={index} className="relative group">
                <img 
                  src={image.url} 
                  alt={image.name} 
                  className="w-full h-32 object-cover rounded-md"
                />
                <button
                  type="button"
                  onClick={() => handleImageRemove(index)}
                  className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <FaTrash className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>

          <label className="flex flex-col items-center justify-center w-full p-6 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <FaUpload className="w-8 h-8 mb-4 text-[#1A365D]" />
              <p className="mb-2 text-sm text-[#1A365D]">
                <span className="font-semibold">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-gray-500">PNG, JPG, JPEG (MAX. 10MB each)</p>
            </div>
            <input 
              type="file" 
              className="hidden" 
              multiple 
              accept="image/*"
              onChange={handleImageUpload}
              disabled={uploadingImages}
            />
          </label>
          {uploadingImages && <p className="mt-2 text-sm text-[#D4AF37]">Uploading images...</p>}
        </div>

        {/* Form Actions */}
        <div className="flex justify-end space-x-4 border-t pt-6">
          <button
            type="button"
            onClick={() => navigate('/admin/properties')}
            className="px-6 py-2 border border-[#1A365D] text-[#1A365D] rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-[#1A365D] text-white rounded-md hover:bg-[#2C5282]"
          >
            {isEditMode ? 'Update Property' : 'Add Property'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PropertyForm;