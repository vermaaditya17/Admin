import React from 'react';
import { Link } from 'react-router-dom';

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gray-800 text-white p-4">
      <h2 className="text-xl font-bold mb-6">Admin Panel</h2>
      <nav>
        <ul>
          <li className="mb-4">
            <Link to="/" className="hover:text-gray-300">
              Manage Projects
            </Link>
          </li>
          <li className="mb-4">
            <Link to="/clients" className="hover:text-gray-300">
              Manage Clients
            </Link>
          </li>
          <li className="mb-4">
            <Link to="/contacts" className="hover:text-gray-300">
              View Contacts
            </Link>
          </li>
          <li className="mb-4">
            <Link to="/subscriptions" className="hover:text-gray-300">
              View Subscribers
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}