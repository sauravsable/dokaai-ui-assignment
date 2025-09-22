'use client';

import React, { useState } from 'react';

type SavedForm = Record<string, any>;

export default function NodeForm({
  mode,
  kind,
  initial,
  onCancel,
  onSave,
}: {
  mode: 'create' | 'edit';
  kind: 'recipients' | 'binaryCondition';
  initial?: SavedForm;
  onCancel: () => void;
  onSave: (form: SavedForm) => void;
}) {
  const [form, setForm] = useState<SavedForm>(initial || {});
  const setField = (k: string, v: any) => setForm((s) => ({ ...s, [k]: v }));

  const fields = {
    recipients: (
      <>
        <label className="text-xs block mb-1">Cohort / Emails</label>
        <input
          name="cohort"
          value={form.cohort || ''}
          onChange={(e) => setField('cohort', e.target.value)}
          className="w-full border px-2 py-1 rounded text-sm"
          placeholder="e.g. Active users or comma separated emails"
        />
      </>
    ),
    binaryCondition: (
      <>
        <label className="text-xs block mb-1">Expression</label>
        <input
          name="expression"
          value={form.expression || ''}
          onChange={(e) => setField('expression', e.target.value)}
          className="w-full border px-2 py-1 rounded text-sm"
          placeholder="e.g. user.type == influencer"
        />
      </>
    ),
  };

  return (
    <div className="fixed inset-0 flex items-center justify-start bg-black/40 z-40">
      <div className="bg-white rounded shadow-lg w-[400px] p-4 ml-6">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-semibold text-sm">
            {mode === 'create' ? `Add ${kind}` : `Edit ${kind}`}
          </h3>
          <button className="text-xs text-gray-500" onClick={onCancel}>
            Close
          </button>
        </div>

        <div className="space-y-3">{fields[kind]}</div>

        <div className="mt-4 flex justify-end gap-2">
          <button onClick={onCancel} className="px-3 py-1 rounded border text-sm">
            Cancel
          </button>
          <button
            onClick={() => onSave(form)}
            className="px-3 py-1 rounded bg-green-600 text-white text-sm"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
