'use client';

import { Handle, Position } from 'reactflow';
import CallMergeIcon from '@mui/icons-material/CallMerge';

// Props interface: receives multiple condition data from ReactFlow node
interface MultipleConditionNodeProps {
  data: {
    conditionName: string; // Name/description of the condition
    rules: {
      // Array of individual rules for the condition
      id: string;
      property: string;
      operator: string;
      value: string;
    }[];
  };
}

/**
 * Custom ReactFlow Node: MultipleConditionNode
 * - Displays a node with multiple conditional rules
 * - Top handle: incoming connection
 * - Bottom handles: one for each rule, allowing branching
 */
export default function MultipleConditionNode({ data }: MultipleConditionNodeProps) {
  return (
    <div className="px-4 py-2 rounded-lg bg-white text-black shadow-md border-l-4 border-primary h-auto w-[240px]">
      {/* Top handle: incoming connection */}
      <Handle type="target" position={Position.Top} className="bg-gray-500" />

      {/* Header with icon */}
      <div className="flex items-center gap-2">
        <CallMergeIcon className="h-4 w-4" />
        <h3 className="font-semibold text-sm">Multiple Condition</h3>
      </div>

      {/* List of rules */}
      <div className="space-y-1 mt-2">
        {data.rules.map((rule, index) => (
          <div key={rule.id} className="text-xs text-gray-700">
            {index + 1}. {rule.property} {rule.operator} {rule.value}
          </div>
        ))}
      </div>

      {/* Bottom handles: one for each rule for branching */}
      {data.rules.map((rule, index) => (
        <Handle
          key={rule.id}
          type="source"
          position={Position.Bottom}
          id={rule.id} // unique id for ReactFlow connection
          style={{ left: `${20 + index * 40}px` }} // space out handles horizontally
          className="bg-primary"
        />
      ))}
    </div>
  );
}
