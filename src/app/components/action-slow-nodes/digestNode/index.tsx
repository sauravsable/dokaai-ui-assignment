'use client';

import { Handle, Position } from 'reactflow';
import InboxIcon from '@mui/icons-material/Inbox';

// Props interface: receives digest data from ReactFlow node
interface DigestNodeProps {
  data: {
    digestName: string; // Name/description of the digest
    frequency: string; // Frequency of the digest (daily, weekly, monthly)
    time: string; // Time of execution (e.g., "09:00")
  };
}

/**
 * Custom ReactFlow Node: DigestNode
 * - Displays a digest step in the workflow
 * - Has one target handle at the top (incoming connection)
 * - Has one source handle at the bottom (outgoing connection)
 */
export default function DigestNode({ data }: DigestNodeProps) {
  return (
    <div className="px-4 py-2 rounded-lg bg-white text-black shadow-md border-l-2 border-primary h-auto w-[240px]">
      {/* Top handle: incoming connection */}
      <Handle type="target" position={Position.Top} className="bg-gray-500" />

      {/* Header with icon */}
      <div className="flex items-center gap-2">
        <InboxIcon className="h-4 w-4" />
        <h3 className="font-semibold text-sm">Digest</h3>
      </div>

      {/* Description of the digest */}
      <p className="text-xs mt-1 text-gray-700">
        {data.digestName || 'Untitled Digest'} <br />
        Runs {data.frequency} at {data.time}
      </p>

      {/* Bottom handle: single outgoing connection */}
      <Handle type="source" position={Position.Bottom} className="bg-primary" />
    </div>
  );
}
