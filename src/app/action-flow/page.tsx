'use client';

import React from 'react';
import { Sidebar } from '../components/action-flow/sidebar';
import { Topbar } from '../components/action-flow/topbar';
import { ActionFlowTable } from '../components/action-flow/actionflowtable';

export default function ActionFlow() {
  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar on the left */}
      <Sidebar />

      {/* Main content on the right */}
      <div className="flex-1 flex flex-col">
        {/* Topbar at the top */}
        <Topbar />

        {/* Table content below the topbar */}
        <ActionFlowTable />
      </div>
    </div>
  );
}
