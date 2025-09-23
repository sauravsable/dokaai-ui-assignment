'use client';

import { useRouter } from 'next/navigation';
import { useWorkflow } from '../../../../providers/workflow-context-provider';
import { useToast } from '@/providers/toast-provider';
import WorkflowIcon from '@mui/icons-material/Work';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import SaveIcon from '@mui/icons-material/Save';
import SendIcon from '@mui/icons-material/Send';

/**
 * CanvasHeader
 * ------------
 * Header component for the workflow canvas.
 * - Displays the workflow name and icon
 * - Provides "Edit" and "Publish" actions
 * - Handles saving workflow to localStorage
 */
export default function CanvasHeader() {
  const router = useRouter();
  const { workflowName, workflowDescription, startNodeCreated, nodes, edges } = useWorkflow();
  const toast = useToast();

  /**
   * Save the current workflow to localStorage
   * - Generates a unique flow ID
   * - Stores nodes, edges, name, description, timestamp
   * - Shows success toast
   * - Navigates back to action-flow page
   */
  const handleSaveFlow = () => {
    const flowId = `flow-${Date.now()}`;
    const flowData = {
      id: flowId,
      name: workflowName,
      description: workflowDescription,
      nodes,
      edges,
      createdAt: new Date().toISOString(),
    };

    const existingFlows = JSON.parse(localStorage.getItem('savedFlows') || '[]');
    existingFlows.push(flowData);
    localStorage.setItem('savedFlows', JSON.stringify(existingFlows));

    toast.success(`Flow "${workflowName}" saved successfully!`);

    // Navigate after a short delay so toast is visible
    setTimeout(() => {
      router.push('/action-flow');
    }, 100);
  };

  return (
    <header className="w-full px-6 py-4 flex items-center justify-between bg-white shadow-sm">
      {/* Left: Workflow icon + name */}
      <div className="flex items-center gap-2">
        <WorkflowIcon className="rounded-md border border-green-600 bg-green-600 text-white" />
        <ChevronRightIcon className="h-6 w-6 text-green-500" />
        <h1 className="text-lg text-black font-semibold truncate overflow-hidden whitespace-nowrap w-40">
          {workflowName}
        </h1>
      </div>

      {/* Right: Actions */}
      <div className="flex gap-4">
        {/* Edit button (currently disabled) */}
        <button
          disabled={!startNodeCreated}
          className={`p-2 rounded flex items-center border transition
            ${
              startNodeCreated
                ? 'text-green-600 border-green-600 hover:bg-primary/10'
                : 'text-gray-400 border-gray-300 cursor-not-allowed bg-gray-100'
            }`}
        >
          <SaveIcon className="inline-block mr-2 h-5 w-5" />
          Edit
        </button>

        {/* Publish button */}
        <button
          disabled={!startNodeCreated}
          className={`px-4 py-2 rounded flex items-center transition
            ${
              startNodeCreated
                ? 'bg-green-600 text-white hover:bg-primary'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          onClick={handleSaveFlow}
        >
          <SendIcon className="inline-block mr-2 h-5 w-5" />
          Publish
        </button>
      </div>
    </header>
  );
}
