'use client';
import React from 'react';
import { Sidebar } from '@/cuteui/components/sidebar';
import { Topbar } from '@/cuteui/components/topbar';
import { ActionFlowTable } from '@/cuteui/components/actionflowtable';

export default function ActionFlow() {
  return (
    <div className="flex h-screen bg-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />
        <ActionFlowTable />
      </div>
    </div>
  );
}
