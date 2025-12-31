import React from 'react';

// Placeholder components for now
const Register = () => <div className="p-8">Register Page - Coming Soon</div>;
const Dashboard = () => <div className="p-8">Dashboard Page - Coming Soon</div>;
const MindMapEditor = () => <div className="p-8">Mind Map Editor - Coming Soon</div>;
const PublicMindMaps = () => <div className="p-8">Public Mind Maps - Coming Soon</div>;
const Profile = () => <div className="p-8">Profile Page - Coming Soon</div>;
const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
      <p className="text-gray-600 mb-8">Page not found</p>
      <a href="/" className="btn btn-primary">Go Home</a>
    </div>
  </div>
);

export { Register, Dashboard, MindMapEditor, PublicMindMaps, Profile, NotFound };