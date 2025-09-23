'use client';

import React, { createContext, useContext, useState } from 'react';
import { Node, Edge } from 'reactflow';

/**
 * Workflow context type definition
 * Provides state and actions for managing the workflow canvas:
 * - Nodes & edges (ReactFlow graph state)
 * - Workflow metadata (name, description)
 * - Sidebar state (open/close, active form type)
 * - Functions to add specific node types
 */
interface WorkflowContextType {
  nodes: Node[];
  edges: Edge[];
  setNodes: React.Dispatch<React.SetStateAction<Node[]>>;
  setEdges: React.Dispatch<React.SetStateAction<Edge[]>>;
  workflowName: string;
  setWorkflowName: (name: string) => void;
  workflowDescription: string;
  setWorkflowDescription: (description: string) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  activeNodeType: string | null;
  setActiveNodeType: (type: string | null) => void;
  startNodeCreated: boolean;

  // Node creation functions
  addStartNode: (data: {
    name: string;
    description: string;
    tag: string;
    notificationType: string;
  }) => void;

  addRecipientNode: (data: {
    customerPool: string;
    selectionType: string;
    targetAudience: string;
  }) => void;

  addBinaryConditionNode: (data: {
    conditionName: string;
    property: string;
    operator: string;
    value: string;
  }) => void;

  addMultipleConditionNode: (data: {
    conditionName: string;
    rules: { id: string; property: string; operator: string; value: string }[];
  }) => void;

  addDelayNode: (data: { delayName: string; duration: string; unit: string }) => void;

  addDigestNode: (data: { digestName: string; frequency: string; time: string }) => void;

  addScheduleNode: (data: {
    scheduleName: string;
    date: string;
    time: string;
    repeat: string;
  }) => void;

  addChannelRouterNode: (data: { routerName: string; channels: string[] }) => void;

  addIndividualChannelNode: (data: {
    channelName: string;
    channelType: string;
    description?: string;
  }) => void;

  addEndNode: (data: { name: string; description: string }) => void;
}

// Create workflow context (initially undefined)
const WorkflowContext = createContext<WorkflowContextType | undefined>(undefined);

export const WorkflowProvider = ({ children }: { children: React.ReactNode }) => {
  // Canvas graph state
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);

  // Workflow metadata
  const [workflowName, setWorkflowName] = useState('Untitled Workflow');
  const [workflowDescription, setWorkflowDescription] = useState('Untitled Workflow');

  // UI state
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeNodeType, setActiveNodeType] = useState<string | null>(null);
  const [startNodeCreated, setStartNodeCreated] = useState(false);

  // ----------------------
  // Node Creation Functions
  // ----------------------

  /** Add a start node (only one allowed) */
  const addStartNode = (data: {
    name: string;
    description: string;
    tag: string;
    notificationType: string;
  }) => {
    const newNode: Node = {
      id: 'start-1',
      type: 'startNode',
      position: { x: 250, y: 100 },
      data,
    };
    setNodes([newNode]);
    setWorkflowName(data.name || 'Untitled Workflow');
    setStartNodeCreated(true);
    setSidebarOpen(false);
    setActiveNodeType(null);
  };

  /** Add a recipient node */
  const addRecipientNode = (data: {
    customerPool: string;
    selectionType: string;
    targetAudience: string;
  }) => {
    const newNode: Node = {
      id: `recipient-${nodes.length + 1}`,
      type: 'recipientNode',
      position: { x: 300, y: 200 + nodes.length * 100 },
      data,
    };
    setNodes((prev) => [...prev, newNode]);
    setSidebarOpen(false);
    setActiveNodeType(null);
  };

  /** Add a binary condition node */
  const addBinaryConditionNode = (data: {
    conditionName: string;
    property: string;
    operator: string;
    value: string;
  }) => {
    const newNode: Node = {
      id: `condition-${Date.now()}`,
      type: 'binaryConditionNode',
      position: { x: 400, y: 200 },
      data,
    };
    setNodes((nds) => [...nds, newNode]);
    setSidebarOpen(false);
    setActiveNodeType(null);
  };

  /** Add a multiple condition node */
  const addMultipleConditionNode = (data: {
    conditionName: string;
    rules: { id: string; property: string; operator: string; value: string }[];
  }) => {
    const newNode: Node = {
      id: `multi-condition-${Date.now()}`,
      type: 'multipleConditionNode',
      position: { x: 500, y: 250 },
      data,
    };
    setNodes((nds) => [...nds, newNode]);
    setSidebarOpen(false);
    setActiveNodeType(null);
  };

  /** Add a delay node */
  const addDelayNode = (data: { delayName: string; duration: string; unit: string }) => {
    const newNode: Node = {
      id: `delay-${Date.now()}`,
      type: 'delayNode',
      position: { x: 400, y: 200 },
      data,
    };
    setNodes((nds) => [...nds, newNode]);
    setSidebarOpen(false);
    setActiveNodeType(null);
  };

  /** Add a digest node */
  const addDigestNode = (data: { digestName: string; frequency: string; time: string }) => {
    const newNode: Node = {
      id: `digest-${Date.now()}`,
      type: 'digestNode',
      position: { x: 500, y: 300 },
      data,
    };
    setNodes((nds) => [...nds, newNode]);
    setSidebarOpen(false);
    setActiveNodeType(null);
  };

  /** Add a schedule node */
  const addScheduleNode = (data: {
    scheduleName: string;
    date: string;
    time: string;
    repeat: string;
  }) => {
    const newNode: Node = {
      id: `schedule-${Date.now()}`,
      type: 'scheduleNode',
      position: { x: 500, y: 400 },
      data,
    };
    setNodes((nds) => [...nds, newNode]);
    setSidebarOpen(false);
    setActiveNodeType(null);
  };

  /** Add a channel router node */
  const addChannelRouterNode = (data: { routerName: string; channels: string[] }) => {
    const newNode: Node = {
      id: `channel-router-${Date.now()}`,
      type: 'channelRouterNode',
      position: { x: 400, y: 400 },
      data,
    };
    setNodes((nds) => [...nds, newNode]);
    setSidebarOpen(false);
    setActiveNodeType(null);
  };

  /** Add an individual channel node */
  const addIndividualChannelNode = (data: {
    channelName: string;
    channelType: string;
    description?: string;
  }) => {
    const newNode: Node = {
      id: `individual-channel-${Date.now()}`,
      type: 'individualChannelNode',
      position: { x: 600, y: 400 },
      data,
    };
    setNodes((nds) => [...nds, newNode]);
    setSidebarOpen(false);
    setActiveNodeType(null);
  };

  /** Add an end node (workflow completion) */
  const addEndNode = (data: { name: string; description: string }) => {
    const newNode: Node = {
      id: 'end-1',
      type: 'endNode',
      position: { x: 350, y: 100 },
      data,
    };
    setNodes((nds) => [...nds, newNode]);
    setSidebarOpen(false);
    setActiveNodeType(null);
  };

  // Provide context value
  return (
    <WorkflowContext.Provider
      value={{
        nodes,
        edges,
        setNodes,
        setEdges,
        workflowName,
        setWorkflowName,
        workflowDescription,
        setWorkflowDescription,
        sidebarOpen,
        setSidebarOpen,
        activeNodeType,
        setActiveNodeType,
        startNodeCreated,
        addStartNode,
        addRecipientNode,
        addBinaryConditionNode,
        addMultipleConditionNode,
        addDelayNode,
        addDigestNode,
        addScheduleNode,
        addChannelRouterNode,
        addIndividualChannelNode,
        addEndNode,
      }}
    >
      {children}
    </WorkflowContext.Provider>
  );
};

/** Custom hook to safely consume workflow context */
export const useWorkflow = () => {
  const ctx = useContext(WorkflowContext);
  if (!ctx) throw new Error('useWorkflow must be used within WorkflowProvider');
  return ctx;
};
