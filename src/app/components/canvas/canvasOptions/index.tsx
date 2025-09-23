'use client';

import {
  CalendarMonth,
  FiberManualRecord,
  AccessTime,
  Storage,
  CallMerge,
  CallSplit,
  Public,
  Mail,
  Group,
} from '@mui/icons-material';
import { SvgIconComponent } from '@mui/icons-material';
import { useWorkflow } from '../../../../providers/workflow-context-provider';

/**
 * Node definitions for the node palette
 * Each node has:
 * - icon: MUI icon component
 * - label: display name
 * - type: workflow node type
 */
const nodes = [
  { icon: Storage, label: 'Recipients', type: 'recipientNode' },
  { icon: CallSplit, label: 'Condition', type: 'binaryConditionNode' },
  { icon: CallMerge, label: 'Multiple Condition', type: 'multipleConditionNode' },
  { icon: AccessTime, label: 'Delay', type: 'delayNode' },
  { icon: Public, label: 'Digest', type: 'digestNode' },
  { icon: CalendarMonth, label: 'Schedule', type: 'scheduleNode' },
  { icon: Mail, label: 'Channel Router', type: 'channelRouterNode' },
  { icon: Group, label: 'Individual Channel', type: 'individualChannelNode' },
  { icon: FiberManualRecord, label: 'End Node', type: 'endNode' },
];

interface NodePaletteProps {
  disabled?: boolean; // disable all node buttons (e.g., before start node is added)
}

interface NodePaletteItemProps {
  icon: SvgIconComponent; // icon for node
  label: string; // label for tooltip
  disabled?: boolean; // disable individual node
  onClick: () => void; // click handler
}

/**
 * Single node button in the palette
 * - Shows icon
 * - Shows tooltip on hover
 * - Disabled state for unavailable nodes
 */
function CanvasOptionItem({ icon: Icon, label, disabled, onClick }: NodePaletteItemProps) {
  return (
    <div className="relative group">
      <button
        title={label} // native tooltip
        disabled={disabled}
        className={`p-1 rounded-md transition-colors
          ${disabled ? 'opacity-40 cursor-not-allowed' : 'hover:bg-primary/20'}
        `}
        onClick={onClick}
      >
        <Icon className="h-4 w-4 text-gray-600 dark:text-gray-300" />
      </button>

      {/* Custom tooltip displayed on hover */}
      {!disabled && (
        <span className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 rounded-md bg-black text-white text-xs opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity">
          {label}
        </span>
      )}
    </div>
  );
}

/**
 * Node palette sidebar for adding nodes to the workflow canvas
 * - Positioned on the left of the canvas
 * - Disabled until a start node is created
 * - Opens the sidebar form when a node is clicked
 */
export default function CanvasOptions({ disabled }: NodePaletteProps) {
  const { setSidebarOpen, setActiveNodeType } = useWorkflow();

  // Handle click on a node: open sidebar and select node type
  const handleNodeClick = (nodeType: string) => {
    setActiveNodeType(nodeType);
    setSidebarOpen(true);
  };

  return (
    <div className="absolute top-1/4 left-4 z-10 -mt-20">
      <aside className="flex flex-col items-center gap-4 p-2 bg-white shadow-lg rounded-2xl">
        {nodes.map((node) => (
          <CanvasOptionItem
            key={node.type}
            icon={node.icon}
            label={node.label}
            disabled={disabled}
            onClick={() => handleNodeClick(node.type)}
          />
        ))}
      </aside>
    </div>
  );
}
