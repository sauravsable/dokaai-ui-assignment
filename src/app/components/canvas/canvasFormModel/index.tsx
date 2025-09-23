'use client';

import { useWorkflow } from '../../../../providers/workflow-context-provider';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';

/**
 * CanvasFormModel
 * ----------------
 * Sidebar panel that slides in/out to display a form for a selected node.
 * - `title`: The title shown at the top of the sidebar
 * - `children`: The form component corresponding to the active node
 */
export default function CanvasFormModel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  // Access sidebar open state from workflow context
  const { sidebarOpen, setSidebarOpen } = useWorkflow();

  return (
    <div
      className={`fixed top-20 bottom-1 left-0 w-96 rounded-xl bg-white shadow-xl transform transition-transform duration-300 z-50
            ${sidebarOpen ? 'translate-x-2' : '-translate-x-full'}`} // Slide in/out animation
    >
      {/* ----------------------
          Header
          ---------------------- */}
      <div className="flex justify-start gap-4 items-center p-4">
        {/* Close button */}
        <ChevronLeftIcon
          className="h-6 w-6 text-gray-500 hover:text-gray-700 cursor-pointer"
          onClick={() => setSidebarOpen(false)} // Close sidebar
        />
        {/* Sidebar title */}
        <h2 className="text-lg text-black font-semibold">{title}</h2>
      </div>

      {/* ----------------------
          Body
          ---------------------- */}
      <div className="p-4 overflow-y-auto h-[calc(100%-64px)]">
        {/* Render the active form */}
        {children}
      </div>
    </div>
  );
}
