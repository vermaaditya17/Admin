import React, { useState, useEffect } from 'react';
// Import our API functions
import { getProjects, addProject } from '../api';

export default function AdminProjects() {
  // State for the form fields
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  // State for the list of projects
  const [projects, setProjects] = useState([]);

  // State for loading and feedback messages
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Function to fetch projects from the API
  const fetchProjects = async () => {
    try {
      const response = await getProjects();
      setProjects(response.data);
    } catch (err) {
      setError('Failed to fetch projects');
    }
  };

  // Use useEffect to fetch projects when the component mounts
  useEffect(() => {
    fetchProjects();
  }, []); // The empty array [] means this runs once on mount

  // Form submission handler
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const projectData = { name, description, image };
      const response = await addProject(projectData);

      // Add new project to our local state to update the list
      setProjects([response.data, ...projects]);

      // Clear the form
      setName('');
      setDescription('');
      setImage('');

      // Show success message
      setSuccess('Project added successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add project');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Manage Projects</h1>

      {/* --- Add Project Form --- */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-semibold mb-4">Add New Project</h2>
        
        {/* Display feedback messages */}
        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
        {success && <div className="bg-green-100 text-green-700 p-3 rounded mb-4">{success}</div>}

        <div className="mb-4">
          <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Project Name</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="description" className="block text-gray-700 font-medium mb-2">Project Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows="3"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="image" className="block text-gray-700 font-medium mb-2">Image URL</label>
          <input
            type="text"
            id="image"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="https://example.com/image.jpg"
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400"
        >
          {loading ? 'Adding...' : 'Add Project'}
        </button>
      </form>

      {/* --- Existing Projects List --- */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-4">Existing Projects</h2>
        <div className="space-y-4">
          {projects.length === 0 ? (
            <p className="text-gray-500">No projects added yet.</p>
          ) : (
            projects.map((project) => (
              <div key={project._id} className="flex items-center p-4 border rounded-md">
                <img src={project.image} alt={project.name} className="w-16 h-16 object-cover rounded-md mr-4" />
                <div>
                  <h3 className="text-lg font-bold">{project.name}</h3>
                  <p className="text-gray-600">{project.description}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}