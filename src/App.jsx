import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import AdminProjects from './pages/AdminProjects';
import AdminClients from './pages/AdminClients';
import AdminContacts from './pages/AdminContacts';
import AdminSubscriptions from './pages/AdminSubscriptions';

function App() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<AdminProjects />} />
          <Route path="/clients" element={<AdminClients />} />
          <Route path="/contacts" element={<AdminContacts />} />
          <Route path="/subscriptions" element={<AdminSubscriptions />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;