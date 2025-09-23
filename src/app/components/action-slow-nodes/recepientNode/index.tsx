'use client';

import { Handle, Position } from 'reactflow';
import MailOutlineIcon from '@mui/icons-material/MailOutline';

/**
 * RecipientNode - Custom ReactFlow node for displaying recipient info
 *
 * Props:
 * - data: object containing node-specific data
 *   - targetAudience: string
 *   - selectionType: string
 *   - customerPool: string
 */
export default function RecipientNode({ data }: any) {
  return (
    <div className="px-4 py-2 rounded-md bg-white text-black shadow-md border-l-2 border-primary h-auto w-[240px]">
      {/* Top Handle: incoming connection */}
      <Handle type="target" position={Position.Top} className="bg-white" />

      {/* Header with icon */}
      <div className="flex items-center gap-2">
        <MailOutlineIcon className="h-4 w-4 text-primary" />
        <h3 className="font-semibold text-black text-sm">Recipients</h3>
      </div>

      {/* Description */}
      <p className="text-xs mt-1 text-black">
        You are using <span className="text-primary font-semibold">{data.targetAudience}</span>{' '}
        {data.selectionType} from{' '}
        <span className="text-primary font-semibold">{data.customerPool}</span> pool.
      </p>

      {/* Bottom Handle: outgoing connection */}
      <Handle type="source" position={Position.Bottom} className="bg-white" />
    </div>
  );
}
