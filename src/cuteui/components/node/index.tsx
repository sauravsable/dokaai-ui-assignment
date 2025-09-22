import { Handle, Position } from 'reactflow';

export const NodeCard = ({
  icon,
  title,
  description,
  width = 180,
  handles = [],
}: {
  icon: React.ReactNode;
  title: string;
  description?: string;
  width?: number;
  handles?: {
    id?: string;
    type: 'source' | 'target';
    position: Position;
    style?: React.CSSProperties;
  }[];
}) => {
  return (
    <div style={{ width }} className="bg-white rounded shadow p-3 text-xs">
      <div className="flex gap-2">
        <div>{icon}</div>
        <div>
          <div className="font-medium">{title}</div>
          <div className="text-xs text-gray-500 truncate">{description}</div>
        </div>
      </div>
      {handles.map((h, i) => (
        <Handle key={h.id || i} id={h.id} type={h.type} position={h.position} style={h.style} />
      ))}
    </div>
  );
};
