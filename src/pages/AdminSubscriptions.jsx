import React, { useState, useEffect } from 'react';
import { getSubscriptions } from '../api';

export default function AdminSubscriptions() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSubscriptions = async () => {
      try {
        setLoading(true);
        const response = await getSubscriptions();
        setSubscriptions(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch subscribers');
      } finally {
        setLoading(false);
      }
    };

    fetchSubscriptions();
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Newsletter Subscribers</h1>

      <div className="bg-white p-6 rounded-lg shadow-md">
        {loading && <p className="text-gray-500">Loading subscribers...</p>}
        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
        
        {!loading && !error && (
          <div className="space-y-3">
            {subscriptions.length === 0 ? (
              <p className="text-gray-500">No subscribers yet.</p>
            ) : (
              subscriptions.map((sub) => (
                <div key={sub._id} className="p-4 border rounded-md bg-gray-50">
                  <p className="text-sm font-medium text-gray-800">{sub.email}</p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}