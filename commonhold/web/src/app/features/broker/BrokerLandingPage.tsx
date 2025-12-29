import React from 'react';
import { useNavigate } from 'react-router-dom';

export function BrokerLandingPage() {
  const navigate = useNavigate();

  return (
    <div className="relative flex size-full min-h-screen flex-col bg-[var(--background-color)]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[var(--background-color)]/80 backdrop-blur-sm">
        <div className="flex items-center p-4 pb-2 justify-between">
          <h1 className="text-white text-xl font-bold leading-tight tracking-[-0.015em]">
            Broker Dashboard
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">
              Welcome to Your Broker Dashboard
            </h2>
            <p className="text-[var(--placeholder-color)] text-lg">
              Manage your projects and purchase groups from here
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Projects Card */}
            <div 
              className="bg-[var(--input-background-color)] p-8 rounded-xl cursor-pointer hover:bg-gray-800/50 transition-colors"
              onClick={() => navigate('/broker/projects/list')}
            >
              <div className="flex items-center mb-4">
                <span className="material-symbols-outlined text-[var(--primary-color)] text-3xl mr-3">
                  apartment
                </span>
                <h3 className="text-xl font-semibold text-white">View Projects</h3>
              </div>
              <p className="text-[var(--placeholder-color)] mb-4">
                Browse and manage your property development projects. View project details, edit information, and create new projects.
              </p>
              <div className="flex items-center text-[var(--primary-color)] font-medium">
                <span>Manage Projects</span>
                <span className="material-symbols-outlined ml-2">arrow_forward</span>
              </div>
            </div>

            {/* Purchase Groups Card */}
            <div 
              className="bg-[var(--input-background-color)] p-8 rounded-xl cursor-pointer hover:bg-gray-800/50 transition-colors"
              onClick={() => navigate('/broker/purchase-groups/list')}
            >
              <div className="flex items-center mb-4">
                <span className="material-symbols-outlined text-[var(--primary-color)] text-3xl mr-3">
                  groups
                </span>
                <h3 className="text-xl font-semibold text-white">View Purchase Groups</h3>
              </div>
              <p className="text-[var(--placeholder-color)] mb-4">
                Manage purchase groups for your projects. Review applications, approve buyers, and create new purchase groups.
              </p>
              <div className="flex items-center text-[var(--primary-color)] font-medium">
                <span>Manage Groups</span>
                <span className="material-symbols-outlined ml-2">arrow_forward</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <button 
                onClick={() => navigate('/broker/projects/new')}
                className="bg-[var(--primary-color)] text-[var(--text-dark-color)] px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center"
              >
                <span className="material-symbols-outlined mr-2">add</span>
                Add New Project
              </button>
              <button 
                onClick={() => navigate('/broker/purchase-groups/new')}
                className="bg-[var(--input-background-color)] text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800/50 transition-colors flex items-center justify-center border border-gray-600"
              >
                <span className="material-symbols-outlined mr-2">add</span>
                Create Purchase Group
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}