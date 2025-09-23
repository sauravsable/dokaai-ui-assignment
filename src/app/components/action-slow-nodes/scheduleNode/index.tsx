'use client';

import { Handle, Position } from 'reactflow';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';

/**
 * ScheduleNode - ReactFlow node for displaying a scheduled action
 *
 * Props:
 * - data: object containing schedule details
 *   - scheduleName: string
 *   - date: string
 *   - time: string
 *   - repeat: string (e.g., none, daily, weekly)
 */
interface ScheduleNodeProps {
  data: {
    scheduleName: string;
    date: string;
    time: string;
    repeat: string;
  };
}

export default function ScheduleNode({ data }: ScheduleNodeProps) {
  return (
    <div className="px-4 py-2 rounded-lg bg-white text-black shadow-md border-l-2 border-primary h-auto w-[240px]">
      {/* Top Handle for incoming connections */}
      <Handle type="target" position={Position.Top} className="bg-gray-500" />

      {/* Header with icon */}
      <div className="flex items-center gap-2">
        <CalendarTodayIcon className="h-4 w-4" />
        <h3 className="font-semibold text-sm">Schedule</h3>
      </div>

      {/* Schedule description */}
      <p className="text-xs mt-1 text-gray-700">
        {data.scheduleName || 'Untitled Schedule'} <br />
        {data.date} at {data.time} ({data.repeat})
      </p>

      {/* Bottom Handle for outgoing connections */}
      <Handle type="source" position={Position.Bottom} className="bg-primary" />
    </div>
  );
}
