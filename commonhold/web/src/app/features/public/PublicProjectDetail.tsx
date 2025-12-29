import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiService } from '../../services/apiService';
import { GlobalHeader } from '../../components/GlobalHeader';

interface Project {
  id: string;
  name: string;
  description: string;
  location: string;
  status: string;
  type: string;
  startingPrice?: number;
  currency?: string;
  images?: string[];
}

interface PurchaseGroup {
  id: string;
  name: string;
  minParticipants: number;
  maxParticipants: number;
  currentParticipants: number;
  deadline?: string;
  terms: string;
}

export function PublicProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [purchaseGroups, setPurchaseGroups] = useState<PurchaseGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const loadProjectDetails = useCallback(async () => {
    try {
      setLoading(true);
      const [projectData, groupsData] = await Promise.all([
        apiService.get<Project>(`/projects/${id}`),
        apiService.get<PurchaseGroup[]>(`/purchase-groups?projectId=${id}`)
      ]);
      
      setProject(projectData);
      setPurchaseGroups(groupsData);
    } catch (err) {
      setError('Failed to load project details. Please try again later.');
      console.error('Error loading project:', err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      loadProjectDetails();
    }
  }, [id, loadProjectDetails]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <GlobalHeader />
        <div className="flex justify-center items-center h-64">
          <div className="text-xl">Loading project details...</div>
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen bg-gray-50">
        <GlobalHeader />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error || 'Project not found'}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <GlobalHeader />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link to="/" className="text-blue-600 hover:text-blue-800">
            ← Back to Projects
          </Link>
        </nav>

        {/* Project Details */}
        <div className="bg-white rounded-lg shadow-sm border mb-8">
          {/* Project Images */}
          <div className="relative">
            {project.images && project.images.length > 0 ? (
              <div className="h-64 bg-gray-200 rounded-t-lg overflow-hidden">
                <img 
                  src={project.images[currentImageIndex]} 
                  alt={`${project.name} view ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                  }}
                />
                <div className="hidden h-full flex items-center justify-center bg-gray-200">
                  <span className="text-gray-500 text-lg">Image unavailable</span>
                </div>

                {/* Navigation Arrows */}
                {project.images.length > 1 && (
                  <>
                    <button
                      onClick={() => setCurrentImageIndex(prev => 
                        prev === 0 ? (project.images?.length || 1) - 1 : prev - 1
                      )}
                      className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-2 rounded-full transition duration-200"
                      aria-label="Previous image"
                    >
                      ←
                    </button>
                    <button
                      onClick={() => setCurrentImageIndex(prev => 
                        prev === (project.images?.length || 1) - 1 ? 0 : prev + 1
                      )}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-2 rounded-full transition duration-200"
                      aria-label="Next image"
                    >
                      →
                    </button>
                  </>
                )}

                {/* Image Gallery Indicator */}
                {project.images.length > 1 && (
                  <div className="absolute bottom-4 right-4 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm">
                    {currentImageIndex + 1} / {project.images.length}
                  </div>
                )}

                {/* Dot Indicators */}
                {project.images.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                    {project.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition duration-200 ${
                          index === currentImageIndex 
                            ? 'bg-white' 
                            : 'bg-white bg-opacity-50 hover:bg-opacity-75'
                        }`}
                        aria-label={`View image ${index + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="h-64 bg-gray-200 rounded-t-lg flex items-center justify-center">
                <span className="text-gray-500 text-lg">No images available</span>
              </div>
            )}
          </div>
          
          <div className="p-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{project.name}</h1>
                <p className="text-xl text-gray-600">{project.location}</p>
              </div>
              <div className="text-right">
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                  project.status === 'NEW' ? 'bg-green-100 text-green-800' :
                  project.status === 'ACTIVE' ? 'bg-blue-100 text-blue-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {project.status}
                </span>
                {project.startingPrice && (
                  <p className="text-2xl font-bold text-green-600 mt-2">
                    From {project.currency || '$'}{project.startingPrice.toLocaleString()}
                  </p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <h2 className="text-xl font-semibold mb-4">Project Description</h2>
                <p className="text-gray-700 mb-6">{project.description}</p>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">Property Type</h3>
                  <p className="text-gray-700">{project.type?.replace('_', ' ')}</p>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-4">Available Purchase Groups</h2>
                {purchaseGroups.length === 0 ? (
                  <p className="text-gray-600">No purchase groups available yet.</p>
                ) : (
                  <div className="space-y-4">
                    {purchaseGroups.map((group) => (
                      <div key={group.id} className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="font-semibold mb-2">{group.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">
                          {group.currentParticipants}/{group.maxParticipants} participants
                        </p>
                        <p className="text-sm text-gray-700 mb-3">{group.terms}</p>
                        <Link
                          to={`/register?role=buyer&group=${group.id}`}
                          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700 transition duration-200"
                        >
                          Join Group
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-blue-600 text-white p-8 rounded-lg text-center">
          <h2 className="text-2xl font-bold mb-4">Interested in this project?</h2>
          <p className="mb-6">
            Register as a buyer to join purchase groups and get exclusive access to investment opportunities.
          </p>
          <Link
            to="/register?role=buyer"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-200"
          >
            Register as Buyer
          </Link>
        </div>
      </div>
    </div>
  );
}

