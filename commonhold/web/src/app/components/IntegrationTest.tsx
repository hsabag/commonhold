import React, { useState, useEffect } from 'react';
import { projectService } from '../services/projectService';

export function IntegrationTest() {
  const [testResults, setTestResults] = useState({
    apiConnection: 'testing...',
    dataFetch: 'testing...',
    projects: [] as { id: string; name: string; location: string; status: string; startingPrice?: number }[],
    error: null as string | null
  });

  useEffect(() => {
    runIntegrationTest();
  }, []);

  const runIntegrationTest = async () => {
    try {
      // Test 1: Check if API is accessible
      setTestResults(prev => ({ ...prev, apiConnection: 'testing API connection...' }));
      
      const response = await fetch('http://localhost:3333/api/test/frontend');
      if (response.ok) {
        setTestResults(prev => ({ ...prev, apiConnection: '✅ API connection successful' }));
      } else {
        throw new Error(`API responded with status: ${response.status}`);
      }

      // Test 2: Try to fetch real project data
      setTestResults(prev => ({ ...prev, dataFetch: 'fetching real project data...' }));
      
      const projects = await projectService.getPublicProjects();
      
      setTestResults(prev => ({
        ...prev,
        dataFetch: `✅ Successfully fetched ${projects.length} projects from database`,
        projects: projects.slice(0, 3) // Show first 3 projects as sample
      }));

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      setTestResults(prev => ({
        ...prev,
        apiConnection: prev.apiConnection.includes('✅') ? prev.apiConnection : '❌ API connection failed',
        dataFetch: `❌ Failed to fetch data: ${errorMessage}`,
        error: errorMessage
      }));
    }
  };

  return (
    <div className="min-h-screen bg-[var(--background-color)] text-white p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Full-Stack Integration Test</h1>
        
        <div className="space-y-4 mb-8">
          <div className="bg-[var(--input-background-color)] p-4 rounded-lg">
            <h2 className="text-lg font-semibold mb-2">Backend API Status</h2>
            <p className="text-sm">{testResults.apiConnection}</p>
          </div>

          <div className="bg-[var(--input-background-color)] p-4 rounded-lg">
            <h2 className="text-lg font-semibold mb-2">Database Integration</h2>
            <p className="text-sm">{testResults.dataFetch}</p>
          </div>
        </div>

        {testResults.projects.length > 0 && (
          <div className="bg-[var(--input-background-color)] p-4 rounded-lg mb-8">
            <h2 className="text-lg font-semibold mb-4">Real Project Data from Database</h2>
            <div className="space-y-3">
              {testResults.projects.map((project, index) => (
                <div key={project.id || index} className="border border-gray-600 p-3 rounded">
                  <h3 className="font-medium">{project.name}</h3>
                  <p className="text-sm text-gray-400">
                    📍 {project.location} | 
                    🏷️ {project.status} | 
                    💰 {project.startingPrice ? `$${project.startingPrice.toLocaleString()}` : 'Price not set'}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">ID: {project.id}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {testResults.error && (
          <div className="bg-red-900/20 border border-red-500 p-4 rounded-lg mb-8">
            <h2 className="text-lg font-semibold mb-2 text-red-400">Integration Issues</h2>
            <p className="text-sm text-red-300">{testResults.error}</p>
            <div className="mt-3 text-xs text-gray-400">
              <p>Troubleshooting steps:</p>
              <ul className="list-disc list-inside ml-2 mt-1">
                <li>Ensure PostgreSQL database is running: <code>nx run api:db:start</code></li>
                <li>Start the API server: <code>nx run api:serve</code></li>
                <li>Check API is running on http://localhost:3333</li>
                <li>Verify CORS settings allow frontend requests</li>
              </ul>
            </div>
          </div>
        )}

        <div className="bg-[var(--input-background-color)] p-4 rounded-lg">
          <h2 className="text-lg font-semibold mb-2">Integration Summary</h2>
          <div className="text-sm space-y-1">
            <p>✅ Created real TypeORM entities and services</p>
            <p>✅ Built REST API endpoints for projects</p>
            <p>✅ Created React service layer for API calls</p>
            <p>✅ Updated components to use real data instead of mock data</p>
            <p>✅ Set up automatic database seeding</p>
          </div>
        </div>

        <button 
          onClick={runIntegrationTest}
          className="mt-4 bg-[var(--primary-color)] text-[var(--text-dark-color)] px-4 py-2 rounded font-medium hover:opacity-80"
        >
          Re-run Integration Test
        </button>
      </div>
    </div>
  );
}