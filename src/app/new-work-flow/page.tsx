'use client';

import CanvasBody from '../components/canvas/canvasBody';
import CanvasHeader from '../components/canvas/canvasHeader';
import { WorkflowProvider } from '@/providers/workflow-context-provider';

export default function WorkflowPage() {
  return (
    <WorkflowProvider>
      <div className="flex flex-col h-screen">
        {/* Top header: shows workflow name, controls, etc. */}
        <CanvasHeader />

        {/* Main body: canvas area */}
        <div className="flex-1 relative">
          <CanvasBody />
        </div>
      </div>
    </WorkflowProvider>
  );
}
