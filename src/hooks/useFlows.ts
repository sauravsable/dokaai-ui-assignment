'use client';

import { useEffect, useState } from 'react';

export type Flow = {
  id: string;
  name: string;
  description?: string;
  nodes: any[];
  edges: any[];
};

const STORAGE_KEY = 'savedFlows';

export function useFlows() {
  const [flows, setFlows] = useState<Flow[]>([]);

  // Load on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setFlows(JSON.parse(stored));
    }
  }, []);

  // Save whenever flows change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(flows));
  }, [flows]);

  const addFlow = (flow: Flow) => setFlows((prev) => [...prev, flow]);

  const updateFlow = (id: string, updated: Partial<Flow>) =>
    setFlows((prev) => prev.map((f) => (f.id === id ? { ...f, ...updated } : f)));

  const deleteFlow = (id: string) => setFlows((prev) => prev.filter((f) => f.id !== id));

  const getFlow = (id: string) => flows.find((f) => f.id === id);

  return { flows, addFlow, updateFlow, deleteFlow, getFlow };
}
