'use client';

import React from 'react';
import ReactFlow, {
  Background,
  Controls,
  applyNodeChanges,
  applyEdgeChanges,
  NodeChange,
  EdgeChange,
  Connection,
} from 'reactflow';
import 'reactflow/dist/style.css';
import FlashOnIcon from '@mui/icons-material/FlashOn';

// Import all node components
import StartNode from '../../action-slow-nodes/startNode';
import RecipientNode from '../../action-slow-nodes/recepientNode';
import BinaryConditionNode from '../../action-slow-nodes/binaryConditionNode';
import MultipleConditionNode from '../../action-slow-nodes/multipleConditionNode';
import DelaysNode from '../../action-slow-nodes/delayNode';
import DigestNode from '../../action-slow-nodes/digestNode';
import ScheduleNode from '../../action-slow-nodes/scheduleNode';

// Import all corresponding forms for sidebar
import StartNodeForm from '../../action-flow-forms/startForm';
import RecipientNodeForm from '../../action-flow-forms/recepientForm';
import BinaryConditionForm from '../../action-flow-forms/binaryConditionForm/binaryCondition';
import MultipleConditionForm from '../../action-flow-forms/multipleConditionForm';
import DelaysNodeForm from '../../action-flow-forms/delayForm';
import DigestNodeForm from '../../action-flow-forms/digestForm';
import ScheduleNodeForm from '../../action-flow-forms/scheduleForm';

// Utility components
import CanvasOptions from '../canvasOptions';
import CanvasFormModel from '../canvasFormModel';
import { useWorkflow } from '../../../../providers/workflow-context-provider';

// ----------------------
// ReactFlow Node Type Mapping
// ----------------------
// Each key is a node type used in your workflow context
// Each value is the corresponding React component to render on canvas
const nodeTypes = {
  startNode: StartNode,
  recipientNode: RecipientNode,
  binaryConditionNode: BinaryConditionNode,
  multipleConditionNode: MultipleConditionNode, // fixed typo
  delayNode: DelaysNode,
  digestNode: DigestNode,
  scheduleNode: ScheduleNode,
};

// ----------------------
// Sidebar Forms Mapping
// ----------------------
// Each node type maps to a form component to edit its properties
const formsMap: Record<string, React.FC<any>> = {
  startNode: StartNodeForm,
  recipientNode: RecipientNodeForm,
  binaryConditionNode: BinaryConditionForm,
  multipleConditionNode: MultipleConditionForm,
  delayNode: DelaysNodeForm,
  digestNode: DigestNodeForm,
  scheduleNode: ScheduleNodeForm,
};

export default function CanvasBody() {
  // ----------------------
  // Get workflow state & actions from context
  // ----------------------
  const {
    nodes,
    edges,
    setNodes,
    setEdges,
    startNodeCreated,
    sidebarOpen,
    setSidebarOpen,
    activeNodeType,
    setActiveNodeType,
    addStartNode,
    addRecipientNode,
    addBinaryConditionNode,
    addMultipleConditionNode,
    addDelayNode,
    addDigestNode,
    addScheduleNode,
  } = useWorkflow();

  // ----------------------
  // ReactFlow node/edge change handlers
  // ----------------------
  const onNodesChange = (changes: NodeChange[]) =>
    setNodes((nds) => applyNodeChanges(changes, nds));

  const onEdgesChange = (changes: EdgeChange[]) =>
    setEdges((eds) => applyEdgeChanges(changes, eds));

  // Called when user draws a connection between nodes
  const onConnect = (connection: Connection) =>
    setEdges((eds) => [
      ...eds,
      {
        id: `${connection.source}-${connection.target}`, // unique edge ID
        source: connection.source!,
        target: connection.target!,
        sourceHandle: connection.sourceHandle,
        targetHandle: connection.targetHandle,
      },
    ]);

  // ----------------------
  // Mapping node type → addNode function
  // ----------------------
  // Used by forms to add a new node to the canvas
  const addNodeMap: Record<string, Function> = {
    startNode: addStartNode,
    recipientNode: addRecipientNode,
    binaryConditionNode: addBinaryConditionNode,
    multipleConditionNode: addMultipleConditionNode,
    delayNode: addDelayNode,
    digestNode: addDigestNode,
    scheduleNode: addScheduleNode,
  };

  // Get the active form component and addNode function dynamically
  const ActiveForm = activeNodeType ? formsMap[activeNodeType] : null;
  const addNodeFn = activeNodeType ? addNodeMap[activeNodeType] : undefined;

  // Sidebar title for each node type
  const sidebarTitleMap: Record<string, string> = {
    startNode: 'Start Node',
    recipientNode: 'Choose recipient type',
    binaryConditionNode: 'Binary Condition',
    multipleConditionNode: 'Multiple Condition',
    delayNode: 'Delay Node',
    digestNode: 'Digest Node',
    scheduleNode: 'Schedule Node',
  };

  return (
    <div className="w-full h-full relative bg-slate-300">
      {/* ----------------------
          Overlay "Click to Start" button if start node not created
          ---------------------- */}
      {!startNodeCreated && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/80 z-10">
          <button
            onClick={() => {
              setActiveNodeType('startNode'); // open start node form
              setSidebarOpen(true);
            }}
            disabled={sidebarOpen}
            className={`px-8 py-4 bg-black text-white font-semibold rounded-lg flex items-center gap-2 border-2 border-gray-300 transition
    ${sidebarOpen ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-800'}`}
          >
            <FlashOnIcon className="h-5 w-5" /> Click to Start
          </button>
        </div>
      )}

      {/* ----------------------
          Node palette on the left
          ---------------------- */}
      <CanvasOptions disabled={!startNodeCreated} />

      {/* ----------------------
          ReactFlow Canvas
          ---------------------- */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
      >
        <Background /> {/* Grid background */}
        <Controls position="bottom-right" /> {/* Zoom/pan controls */}
      </ReactFlow>

      {/* ----------------------
          Sidebar renders form dynamically based on activeNodeType
          ---------------------- */}
      <CanvasFormModel title={activeNodeType ? sidebarTitleMap[activeNodeType] : ''}>
        {ActiveForm && addNodeFn && <ActiveForm onSubmit={addNodeFn} />}
      </CanvasFormModel>
    </div>
  );
}
