'use client';

import { useState } from 'react';
import { FiEdit2 } from 'react-icons/fi';
import { useFlows } from '@/hooks/useFlows';
import { useRouter } from 'next/navigation';
import CutePagination from '@/cuteui/components/pagination';

export const ActionFlowTable = () => {
  const { flows } = useFlows();
  const router = useRouter();

  // 🔹 Pagination state
  const [page, setPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // 🔹 Total number of pages
  const totalPages = Math.ceil(flows.length / itemsPerPage);

  // 🔹 Flows to show on the current page
  const paginatedFlows = flows.slice(
    (page - 1) * itemsPerPage,
    (page - 1) * itemsPerPage + itemsPerPage
  );

  // 🔹 Handlers
  const handlePagination = (_event: React.ChangeEvent<unknown>, newPage: number) =>
    setPage(newPage);
  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setPage(1); // Reset page when items per page changes
  };

  return (
    <div className="p-4 bg-white shadow-sm">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-[#f5f5f5] text-slate-600">
            <th className="py-3 px-4 text-left font-medium">Action flow name</th>
            <th className="py-3 px-4 text-left font-medium">Description</th>
            <th className="py-3 px-4 text-right font-medium">Action</th>
          </tr>
        </thead>
        <tbody>
          {paginatedFlows.length > 0 ? (
            paginatedFlows.map((flow) => (
              <tr
                key={flow.id}
                className="border-b-[3px] border-b-[#f5f5f5] hover:bg-slate-50 transition-colors"
              >
                <td className="py-3 px-4 font-semibold text-slate-800">{flow.name}</td>
                <td className="py-3 px-4 text-slate-500">{flow.description || 'No description'}</td>
                <td className="py-3 px-4 text-right">
                  <button
                    onClick={() => router.push(`/flow/${flow.id}`)}
                    className="inline-flex items-center gap-1 px-2 py-1 text-primary hover:bg-primary/10 rounded-md transition-colors"
                  >
                    <FiEdit2 />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={3} className="py-6 text-center text-slate-400 text-sm">
                No flows created yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* 🔹 Pagination controls */}
      {flows.length > 0 && (
        <div className="mt-4 flex justify-center">
          <CutePagination
            count={totalPages}
            page={page}
            handlePagination={handlePagination}
            itemsPerPage={itemsPerPage}
            onItemsPerPageChange={handleItemsPerPageChange}
            showItemsPerPage
            showGoTo
            itemsPerPageOptions={[5, 10, 25, 50, 100]}
          />
        </div>
      )}
    </div>
  );
};
