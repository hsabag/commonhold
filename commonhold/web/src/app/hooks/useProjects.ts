import { useState, useEffect } from 'react';
import { Project, ProjectFilters, projectService } from '../services/projectService';

interface UseProjectsState {
  projects: Project[];
  loading: boolean;
  error: string | null;
}

export function useProjects(filters?: ProjectFilters) {
  const [state, setState] = useState<UseProjectsState>({
    projects: [],
    loading: true,
    error: null,
  });

  // Serialize filters for dependency comparison
  const filtersKey = JSON.stringify(filters || {});

  useEffect(() => {
    let isMounted = true;

    const fetchProjects = async () => {
      try {
        setState(prev => ({ ...prev, loading: true, error: null }));
        
        const projects = await projectService.getProjects(filters);
        
        if (isMounted) {
          setState({
            projects,
            loading: false,
            error: null,
          });
        }
      } catch (error) {
        if (isMounted) {
          setState(prev => ({
            ...prev,
            loading: false,
            error: error instanceof Error ? error.message : 'Failed to fetch projects',
          }));
        }
      }
    };

    fetchProjects();

    return () => {
      isMounted = false;
    };
  }, [filtersKey, filters]);

  const refetch = () => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    // The useEffect will handle the refetch
  };

  return {
    ...state,
    refetch,
  };
}

export function usePublicProjects() {
  const [state, setState] = useState<UseProjectsState>({
    projects: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    let isMounted = true;

    const fetchProjects = async () => {
      try {
        setState(prev => ({ ...prev, loading: true, error: null }));
        
        const projects = await projectService.getPublicProjects();
        
        if (isMounted) {
          setState({
            projects,
            loading: false,
            error: null,
          });
        }
      } catch (error) {
        if (isMounted) {
          setState(prev => ({
            ...prev,
            loading: false,
            error: error instanceof Error ? error.message : 'Failed to fetch projects',
          }));
        }
      }
    };

    fetchProjects();

    return () => {
      isMounted = false;
    };
  }, []);

  const refetch = () => {
    setState(prev => ({ ...prev, loading: true, error: null }));
  };

  return {
    ...state,
    refetch,
  };
}

interface UseProjectState {
  project: Project | null;
  loading: boolean;
  error: string | null;
}

export function useProject(id: string) {
  const [state, setState] = useState<UseProjectState>({
    project: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let isMounted = true;

    const fetchProject = async () => {
      try {
        setState(prev => ({ ...prev, loading: true, error: null }));
        
        const project = await projectService.getProject(id);
        
        if (isMounted) {
          setState({
            project,
            loading: false,
            error: null,
          });
        }
      } catch (error) {
        if (isMounted) {
          setState(prev => ({
            ...prev,
            loading: false,
            error: error instanceof Error ? error.message : 'Failed to fetch project',
          }));
        }
      }
    };

    if (id) {
      fetchProject();
    }

    return () => {
      isMounted = false;
    };
  }, [id]);

  return state;
}