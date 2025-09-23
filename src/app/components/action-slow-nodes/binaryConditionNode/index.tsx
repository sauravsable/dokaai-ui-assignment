'use client';

import { Handle, Position } from 'reactflow';
import CallSplitIcon from '@mui/icons-material/CallSplit';

// Props interface: receives the condition data from ReactFlow node
interface BinaryConditionNodeProps {
  data: {
    conditionName: string; // Name of the condition
    property: string; // Property to evaluate (e.g., Age, Region)
    operator: string; // Comparison operator (==, !=, >, <)
    value: string; // Value to compare against
  };
}

/**
 * Custom ReactFlow Node: BinaryConditionNode
 * - Displays a conditional statement (if property operator value)
 * - Has one target handle at the top (to connect previous node)
 * - Has two source handles at the bottom for true/false branches
 */
export default function BinaryConditionNode({ data }: BinaryConditionNodeProps) {
  return (
    <div className="px-4 py-2 rounded-lg bg-white text-black shadow-md border-l-2 border-primary h-auto w-[240px] relative">
      {/* Top handle: incoming connection */}
      <Handle type="target" position={Position.Top} className="bg-gray-500" />

      {/* Header with icon */}
      <div className="flex items-center gap-2">
        <CallSplitIcon className="h-4 w-4" />
        <h3 className="font-semibold text-sm">Condition</h3>
      </div>

      {/* Condition description */}
      <p className="text-xs mt-1 text-gray-700">
        if {data.property} {data.operator} {data.value}
      </p>

      {/* Bottom handles: two outgoing connections */}
      <Handle
        type="source"
        position={Position.Bottom}
        id="true" // for the "true" branch
        style={{ left: '40%' }}
        className="bg-red-500"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="false" // for the "false" branch
        style={{ left: '60%' }}
        className="bg-primary"
      />

      {/* Labels for bottom handles */}
      <div className="flex justify-between text-xs text-gray-500 mt-2 px-2">
        <span>True</span>
        <span>False</span>
      </div>
    </div>
  );
}
