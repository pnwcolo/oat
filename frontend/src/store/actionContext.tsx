import { createContext, useContext, useState, ReactNode } from 'react';
import actionService from '../services/mockActionService';
import { Action, CreateActionInput, UpdateActionInput } from '../types/action';

interface ActionContextType {
  actions: Action[];
  currentAction: Action | null;
  loading: boolean;
  error: string | null;
  loadActions: (incidentId?: string) => Promise<void>;
  loadAction: (id: string) => Promise<void>;
  createAction: (input: CreateActionInput) => Promise<void>;
  updateAction: (id: string, input: UpdateActionInput) => Promise<void>;
  deleteAction: (id: string) => Promise<void>;
  clearError: () => void;
}

const ActionContext = createContext<ActionContextType | undefined>(undefined);

export function ActionProvider({ children }: { children: ReactNode }) {
  const [actions, setActions] = useState<Action[]>([]);
  const [currentAction, setCurrentAction] = useState<Action | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadActions = async (incidentId?: string) => {
    try {
      setLoading(true);
      setError(null);
      const response = await actionService.getActions(incidentId);
      setActions(response.actions);
    } catch (err: any) {
      setError(err.message || 'Failed to load actions');
    } finally {
      setLoading(false);
    }
  };

  const loadAction = async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      const action = await actionService.getAction(id);
      setCurrentAction(action);
    } catch (err: any) {
      setError(err.message || 'Failed to load action');
    } finally {
      setLoading(false);
    }
  };

  const createAction = async (input: CreateActionInput) => {
    try {
      setLoading(true);
      setError(null);
      const newAction = await actionService.createAction(input);
      setActions(prev => [...prev, newAction]);
    } catch (err: any) {
      setError(err.message || 'Failed to create action');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateAction = async (id: string, input: UpdateActionInput) => {
    try {
      setLoading(true);
      setError(null);
      const updated = await actionService.updateAction(id, input);
      setActions(prev => prev.map(a => a.id === id ? updated : a));
      if (currentAction?.id === id) {
        setCurrentAction(updated);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to update action');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteAction = async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      await actionService.deleteAction(id);
      setActions(prev => prev.filter(a => a.id !== id));
      if (currentAction?.id === id) {
        setCurrentAction(null);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to delete action');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const clearError = () => setError(null);

  const value: ActionContextType = {
    actions,
    currentAction,
    loading,
    error,
    loadActions,
    loadAction,
    createAction,
    updateAction,
    deleteAction,
    clearError,
  };

  return <ActionContext.Provider value={value}>{children}</ActionContext.Provider>;
}

export function useActions() {
  const context = useContext(ActionContext);
  if (context === undefined) {
    throw new Error('useActions must be used within an ActionProvider');
  }
  return context;
}
