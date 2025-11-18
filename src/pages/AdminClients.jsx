import React, { useState, useEffect } from 'react';
// Import our API functions
import { getClients, addClient } from '../api';

export default function AdminClients() {
  // State for the form fields
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [designation, setDesignation] = useState('');
  const [image, setImage] = useState('');

  // State for the list of clients
  const [clients, setClients] = useState([]);

  // State for loading and feedback messages
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Function to fetch clients from the API
  const fetchClients = async () => {
    try {
      const response = await getClients();
      setClients(response.data);
    } catch (err) {
      setError('Failed to fetch clients');
    }
  };

  // Use useEffect to fetch clients when the component mounts
  useEffect(() => {
    fetchClients();
  }, []); // The empty array [] means this runs once on mount

  // Form submission handler
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const clientData = { name, description, designation, image };
      const response = await addClient(clientData);

      // Add new client to our local state to update the list
      setClients([response.data, ...clients]);

      // Clear the form
      setName('');
      setDescription('');
      setDesignation('');
      setImage('');

      // Show success message
      setSuccess('Client added successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add client');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Manage Clients</h1>

      {/* --- Add Client Form --- */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-semibold mb-4">Add New Client</h2>
        
        {/* Display feedback messages */}
        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
        {success && <div className="bg-green-100 text-green-700 p-3 rounded mb-4">{success}</div>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Client Name</label>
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
            <label htmlFor="designation" className="block text-gray-700 font-medium mb-2">Client Designation</label>
            <input
              type="text"
              id="designation"
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., CEO, Designer"
              required
            />
          </div>
        </div>
        
        <div className="mb-4">
          <label htmlFor="description" className="block text-gray-700 font-medium mb-2">Client Description (Testimonial)</label>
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
          {loading ? 'Adding...' : 'Add Client'}
        </button>
      </form>

      {/* --- Existing Clients List --- */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-4">Existing Clients</h2>
        <div className="space-y-4">
          {clients.length === 0 ? (
            <p className="text-gray-500">No clients added yet.</p>
          ) : (
            clients.map((client) => (
              <div key={client._id} className="flex items-start p-4 border rounded-md">
                <img src={client.image} alt={client.name} className="w-16 h-16 object-cover rounded-full mr-4" />
                <div className="flex-1">
                  <h3 className="text-lg font-bold">{client.name}</h3>
                  <p className="text-sm font-medium text-blue-600">{client.designation}</p>
                  <p className="text-gray-600 mt-2">{client.description}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}