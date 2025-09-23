'use client';
import { Handle, Position } from 'reactflow';
import FlashOnIcon from '@mui/icons-material/FlashOn';

/**
 * StartNode - ReactFlow node representing the starting point of a workflow
 *
 * Props:
 * - data: object containing start node details
 *   - name: string (name of the workflow)
 *   - description: string (optional description)
 */
export default function StartNode({ data }: any) {
  return (
    <div className="p-2 rounded-md bg-white text-black shadow-md border-l-2 border-primary h-[50px] w-[150px]">
      {/* Header: icon + name */}
      <div className="flex items-center gap-2">
        <FlashOnIcon className="h-4 w-4" />
        <h3 className="font-normal text-black text-xs truncate overflow-hidden whitespace-nowrap w-40">
          {data.name || 'Start'}
        </h3>
      </div>

      {/* Description */}
      <p className="text-xs text-black truncate overflow-hidden whitespace-nowrap w-40">
        {data.description || 'Workflow description'}
      </p>

      {/* Bottom Handle for outgoing connections */}
      <Handle type="source" position={Position.Bottom} className="bg-white" />
    </div>
  );
}
