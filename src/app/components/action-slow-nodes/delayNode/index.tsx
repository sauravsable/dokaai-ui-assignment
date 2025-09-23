'use client';

import { Handle, Position } from 'reactflow';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

// Props interface: receives delay data from ReactFlow node
interface DelaysNodeProps {
  data: {
    delayName: string; // Name/description of the delay
    duration: string; // Duration of the delay (e.g., "5")
    unit: string; // Unit of time (minutes, hours, days)
  };
}

/**
 * Custom ReactFlow Node: DelaysNode
 * - Displays a delay step in the workflow
 * - Has one target handle at the top (incoming connection)
 * - Has one source handle at the bottom (outgoing connection)
 */
export default function DelaysNode({ data }: DelaysNodeProps) {
  return (
    <div className="px-4 py-2 rounded-lg bg-white text-black shadow-md border-l-2 border-primary h-auto w-[240px] relative">
      {/* Top handle: incoming connection */}
      <Handle type="target" position={Position.Top} className="bg-gray-500" />

      {/* Header with icon */}
      <div className="flex items-center gap-2">
        <AccessTimeIcon className="h-4 w-4" />
        <h3 className="font-semibold text-sm">Delay</h3>
      </div>

      {/* Description of the delay */}
      <p className="text-xs mt-1 text-gray-700">
        Wait {data.duration} {data.unit} before {data.delayName}
      </p>

      {/* Bottom handle: single outgoing connection */}
      <Handle
        type="source"
        position={Position.Bottom}
        id="next" // Identifier for the outgoing edge
        className="bg-primary"
        style={{ left: '50%' }}
      />
    </div>
  );
}
