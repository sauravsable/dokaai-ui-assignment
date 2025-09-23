'use client';

import { useEffect, useState } from 'react';

/**
 * A flow represents a saved workflow.
 */
export type Flow = {
  id: string; // unique id
  name: string; // workflow name
  description?: string; // optional description
  nodes: any[]; // nodes in the workflow
  edges: any[]; // edges between nodes
};

const STORAGE_KEY = 'savedFlows';

/**
 * Hook to manage flows with localStorage persistence.
 */
export function useFlows() {
  const [flows, setFlows] = useState<Flow[]>([]);

  // Load saved flows on first render
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) setFlows(JSON.parse(stored));
  }, []);

  // Save flows whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(flows));
  }, [flows]);

  // Add new flow
  const addFlow = (flow: Flow) => setFlows((prev) => [...prev, flow]);

  // Update an existing flow by id
  const updateFlow = (id: string, updated: Partial<Flow>) =>
    setFlows((prev) => prev.map((f) => (f.id === id ? { ...f, ...updated } : f)));

  // Delete flow by id
  const deleteFlow = (id: string) => setFlows((prev) => prev.filter((f) => f.id !== id));

  // Get flow by id
  const getFlow = (id: string) => flows.find((f) => f.id === id);

  return { flows, addFlow, updateFlow, deleteFlow, getFlow };
}
