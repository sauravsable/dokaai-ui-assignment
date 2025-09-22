'use client';

import React from 'react';
import { Handle, Position } from 'reactflow';

type WFNodeData = { form?: Record<string, any>; kind: string };

export const RecipientsNode: React.FC<{ data: WFNodeData }> = ({ data }) => (
  <div className="bg-white rounded shadow p-3 text-xs w-44">
    <div className="flex items-start gap-2">
      <div>📥</div>
      <div>
        <div className="font-medium">Recipients</div>
        <div className="text-xs text-gray-500">
          {data.form?.cohort || data.form?.emails || 'Select recipients'}
        </div>
      </div>
    </div>
    <Handle type="target" position={Position.Bottom} />
  </div>
);

export const BinaryConditionNode: React.FC<{ data: WFNodeData }> = ({ data }) => (
  <div className="bg-white rounded shadow p-3 text-xs w-48">
    <div className="flex items-center justify-center gap-2">
      <span>🔀</span>
      <div>
        <div className="font-medium">Condition</div>
        <div className="text-xs text-gray-500">{data.form?.expression || 'if ...'}</div>
      </div>
    </div>
    <Handle type="target" position={Position.Top} />
    <Handle type="target" position={Position.Bottom} />
  </div>
);

export const nodeTypes = {
  recipients: RecipientsNode,
  binaryCondition: BinaryConditionNode,
};
