// src/components/Dashboard/index.jsx
import React, { useState, useEffect } from 'react';

const StatCard = ({ title, value, change, positive }) => (
  <div className="bg-white rounded-lg shadow-md p-6">
    <h3 className="text-lg font-semibold text-gray-700 mb-3">{title}</h3>
    <div className="text-3xl font-bold text-gray-900 mb-2">
      {value}
    </div>
    <div className={`text-sm ${positive ? 'text-green-600' : 'text-red-600'}`}>
      {change} from last week
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState({
    apiCalls: 142,
    successRate: 98.2,
    responseTime: 120,
    trends: {
      apiCalls: '+12%',
      successRate: '+2.3%',
      responseTime: '-15ms'
    }
  });

  useEffect(() => {
    // Function to generate random variations for demo
    const updateStats = () => {
      const randomVariation = (base, range) => {
        return base + (Math.random() * range - range/2);
      };

      setStats({
        apiCalls: Math.floor(randomVariation(142, 20)),
        successRate: Number(randomVariation(98.2, 1).toFixed(1)),
        responseTime: Math.floor(randomVariation(120, 30)),
        trends: {
          apiCalls: `+${Math.floor(randomVariation(12, 4))}%`,
          successRate: `+${Number(randomVariation(2.3, 0.5)).toFixed(1)}%`,
          responseTime: `-${Math.floor(randomVariation(15, 5))}ms`
        }
      });
    };

    // Update immediately and then every 5 seconds
    updateStats();
    const interval = setInterval(updateStats, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Dashboard
          </h1>
          <p className="text-gray-600">
            Welcome to your dashboard. Here you can manage your application settings and view analytics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard 
            title="API Calls" 
            value={stats.apiCalls} 
            change={stats.trends.apiCalls}
            positive={true}
          />
          <StatCard 
            title="Success Rate" 
            value={`${stats.successRate}%`} 
            change={stats.trends.successRate}
            positive={true}
          />
          <StatCard 
            title="Response Time" 
            value={`${stats.responseTime}ms`} 
            change={stats.trends.responseTime}
            positive={true}
          />
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800">Dashboard Information</h3>
              <div className="mt-2 text-sm text-blue-700">
                <p>This dashboard provides an overview of your API usage and application performance.</p>
                <ul className="list-disc list-inside mt-2">
                  <li>View detailed API analytics</li>
                  <li>Manage your account settings</li>
                  <li>Configure authentication preferences</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;