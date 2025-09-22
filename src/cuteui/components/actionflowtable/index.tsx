'use client';

import { FiEdit2 } from 'react-icons/fi';
import { cn } from '@/cuteui/lib/cn';
import { useFlows } from '@/hooks/useFlows';
import { useRouter } from 'next/navigation';

export const ActionFlowTable = () => {
  const { flows } = useFlows();
  const router = useRouter();

  return (
    <div className="p-4 bg-white">
      <table className="w-full border-collapse">
        <thead className={cn('bg-text-hint')}>
          <tr className="border-b text-left px-4 text-gray-500 text-sm">
            <th className="py-2">Action flow name</th>
            <th className="py-2">Description</th>
            <th className="py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {flows.map((flow) => (
            <tr key={flow.id} className="border-b mb-4">
              <td className="py-2">{flow.name}</td>
              <td className="py-2 text-sm text-gray-500">
                {flow.description || 'No description'}
              </td>
              <td
                className="py-2 text-green-500 cursor-pointer"
                onClick={() => router.push(`/flow/${flow.id}`)}
              >
                <FiEdit2 />
              </td>
            </tr>
          ))}
          {flows.length === 0 && (
            <tr>
              <td colSpan={3} className="py-4 text-center text-gray-400">
                No flows created yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
