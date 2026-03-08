// src/components/Home/index.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">
            Welcome to <span className="text-blue-400">Frontend Assignment 4</span>
          </h1>
          <p className="text-xl mb-10 max-w-3xl mx-auto">
            A modern web application implementing secure authentication, multi-factor verification, and API integration with comprehensive error handling.
          </p>
          
          <div className="flex justify-center gap-4">
            <Link 
              to="/login"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg"
            >
              Login
            </Link>
            
            <Link 
              to="/dashboard"
              className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-8 rounded-lg"
            >
              Go to Dashboard
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <FeatureCard
            icon="🔐"
            title="Secure Authentication"
            description="Multiple login methods including standard and social media authentication with MFA protection."
          />
          <FeatureCard
            icon="🛡️"
            title="Robust Error Handling"
            description="Comprehensive error management with user-friendly feedback and recovery options."
          />
          <FeatureCard
            icon="🔄"
            title="API Integration"
            description="Seamless integration with backend services featuring complete CRUD operations."
          />
        </div>
      </div>
    </div>
  );
};

// Helper Component
const FeatureCard = ({ icon, title, description }) => (
  <div className="bg-gray-800 bg-opacity-50 rounded-xl p-6">
    <div className="text-4xl mb-4">{icon}</div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-gray-300">{description}</p>
  </div>
);

export default Home;