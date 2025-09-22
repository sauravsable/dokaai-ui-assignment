'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import ReactFlow, {
  ReactFlowProvider,
  addEdge,
  useNodesState,
  useEdgesState,
  Node,
  Edge,
  Connection,
  MiniMap,
  Controls,
  Background,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { useFlows } from '@/hooks/useFlows';
import { nodeTypes } from '@/cuteui/components/nodeTypes';
import NodeForm from '@/cuteui/components/nodeform';

type WFNodeData = { form?: Record<string, any>; kind: string };

const uid = (() => {
  let i = 1;
  return () => `${Date.now().toString(36)}-${i++}`;
})();

export default function WorkflowBuilderPage() {
  const { id } = useParams();
  const router = useRouter();
  const { addFlow, updateFlow, getFlow } = useFlows();

  const existingFlow = id ? getFlow(id as string) : null;

  const [nodes, setNodes, onNodesChange] = useNodesState<Node<WFNodeData>[]>(
    existingFlow?.nodes || []
  );
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge[]>(existingFlow?.edges || []);
  const [name, setName] = useState(existingFlow?.name || 'Untitled Flow');

  const [addingKind, setAddingKind] = useState<'recipients' | 'binaryCondition' | null>(null);
  const [editingNodeId, setEditingNodeId] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const onConnect = useCallback(
    (connection: Edge | Connection) =>
      setEdges((eds) => addEdge({ ...connection, label: connection.sourceHandle || undefined }, eds)),
    []
  );

  const createNode = (kind: 'recipients' | 'binaryCondition', form: Record<string, any>) => {
    const id = uid();
    const position = { x: 480, y: 200 + nodes.length * 50 };
    const newNode: Node<WFNodeData> = { id, type: kind, position, data: { form, kind } };
    setNodes((nds) => nds.concat(newNode));

    if (selectedNodeId) {
      setEdges((eds) =>
        addEdge({ id: `e-${selectedNodeId}-${id}`, source: selectedNodeId, target: id }, eds)
      );
    }
    setAddingKind(null);
  };

  const updateNode = (nodeId: string, form: Record<string, any>) => {
    setNodes((nds) => nds.map((n) => (n.id === nodeId ? { ...n, data: { ...n.data, form } } : n)));
    setEditingNodeId(null);
  };

  const saveFlow = () => {
    const flowData = {
      id: existingFlow?.id || uid(),
      name,
      description: 'Custom flow',
      nodes,
      edges,
    };
    if (existingFlow) updateFlow(flowData.id, flowData);
    else addFlow(flowData);

    router.push('/');
  };

  const nodeKinds = useMemo(
    () => [
      { key: 'recipients', label: 'Recipients' },
      { key: 'binaryCondition', label: 'Condition' },
    ],
    []
  );

  return (
    <div className="w-full h-screen relative">
      <ReactFlowProvider>
        <div className="flex items-center justify-between bg-white px-6 py-3">
          <input
            className="text-sm font-semibold text-black border-b focus:outline-none"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button
            onClick={saveFlow}
            className="px-3 py-1 rounded bg-emerald-600 text-white text-sm"
          >
            Save Flow
          </button>
        </div>

        <aside className="absolute left-4 top-28 z-20">
          <div className="bg-white rounded shadow p-2 space-y-2 w-44">
            {nodeKinds.map((nk) => (
              <button
                key={nk.key}
                onClick={() => setAddingKind(nk.key as any)}
                className="w-full text-left px-2 py-1 rounded hover:bg-gray-50 text-sm"
              >
                {nk.label}
              </button>
            ))}
          </div>
        </aside>

        <div style={{ width: '100%', height: '100%' }}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            nodeTypes={nodeTypes}
            onNodeClick={(_e, node) => {
              setSelectedNodeId(node.id);
              setEditingNodeId(node.id);
            }}
            fitView
          >
            <MiniMap />
            <Controls />
            <Background gap={16} />
          </ReactFlow>
        </div>

        {addingKind && (
          <NodeForm
            mode="create"
            kind={addingKind}
            onCancel={() => setAddingKind(null)}
            onSave={(f) => createNode(addingKind, f)}
          />
        )}

        {editingNodeId && (
          <NodeForm
            mode="edit"
            kind={nodes.find((n) => n.id === editingNodeId)?.type as any}
            initial={(nodes.find((n) => n.id === editingNodeId)?.data?.form as Record<string, any>) || {}}
            onCancel={() => setEditingNodeId(null)}
            onSave={(f) => updateNode(editingNodeId, f)}
          />
        )}
      </ReactFlowProvider>
    </div>
  );
}
