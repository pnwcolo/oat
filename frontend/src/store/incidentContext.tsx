import { createContext, useContext, useState, ReactNode } from 'react';
import incidentService from '../services/mockIncidentService';
import { Incident, CreateIncidentInput, UpdateIncidentInput } from '../types/incident';

interface IncidentContextType {
  incidents: Incident[];
  currentIncident: Incident | null;
  loading: boolean;
  error: string | null;
  loadIncidents: (projectId?: string) => Promise<void>;
  loadIncident: (id: string) => Promise<void>;
  createIncident: (input: CreateIncidentInput) => Promise<void>;
  updateIncident: (id: string, input: UpdateIncidentInput) => Promise<void>;
  deleteIncident: (id: string) => Promise<void>;
  clearError: () => void;
}

const IncidentContext = createContext<IncidentContextType | undefined>(undefined);

export function IncidentProvider({ children }: { children: ReactNode }) {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [currentIncident, setCurrentIncident] = useState<Incident | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadIncidents = async (projectId?: string) => {
    try {
      setLoading(true);
      setError(null);
      const response = await incidentService.getIncidents(projectId);
      setIncidents(response.incidents);
    } catch (err: any) {
      setError(err.message || 'Failed to load incidents');
    } finally {
      setLoading(false);
    }
  };

  const loadIncident = async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      const incident = await incidentService.getIncident(id);
      setCurrentIncident(incident);
    } catch (err: any) {
      setError(err.message || 'Failed to load incident');
    } finally {
      setLoading(false);
    }
  };

  const createIncident = async (input: CreateIncidentInput) => {
    try {
      setLoading(true);
      setError(null);
      const newIncident = await incidentService.createIncident(input);
      setIncidents(prev => [...prev, newIncident]);
    } catch (err: any) {
      setError(err.message || 'Failed to create incident');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateIncident = async (id: string, input: UpdateIncidentInput) => {
    try {
      setLoading(true);
      setError(null);
      const updated = await incidentService.updateIncident(id, input);
      setIncidents(prev => prev.map(i => i.id === id ? updated : i));
      if (currentIncident?.id === id) {
        setCurrentIncident(updated);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to update incident');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteIncident = async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      await incidentService.deleteIncident(id);
      setIncidents(prev => prev.filter(i => i.id !== id));
      if (currentIncident?.id === id) {
        setCurrentIncident(null);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to delete incident');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const clearError = () => setError(null);

  const value: IncidentContextType = {
    incidents,
    currentIncident,
    loading,
    error,
    loadIncidents,
    loadIncident,
    createIncident,
    updateIncident,
    deleteIncident,
    clearError,
  };

  return <IncidentContext.Provider value={value}>{children}</IncidentContext.Provider>;
}

export function useIncidents() {
  const context = useContext(IncidentContext);
  if (context === undefined) {
    throw new Error('useIncidents must be used within an IncidentProvider');
  }
  return context;
}
