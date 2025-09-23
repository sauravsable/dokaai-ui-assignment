'use client';

import React, { useState } from 'react';
import { TextField } from '@/cuteui/components/textfield';
import CustomSelect from '@/cuteui/components/custom-select';
import { Button } from '@/cuteui/components/button/button';

interface DigestNodeFormProps {
  onSubmit: (data: { digestName: string; frequency: string; time: string }) => void;
}

/**
 * Form for creating a Digest Node in the workflow.
 * Users can configure:
 * - Name of the digest
 * - Frequency (daily, weekly, monthly)
 * - Time to trigger
 */
export default function DigestNodeForm({ onSubmit }: DigestNodeFormProps) {
  // Form state
  const [form, setForm] = useState({
    digestName: '',
    frequency: 'daily', // default value
    time: '09:00', // default time
  });

  // Handle save action
  const handleSave = () => {
    // Validate: digestName must not be empty
    if (!form.digestName.trim()) return;

    // Pass form data back to parent component
    onSubmit(form);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Form fields container */}
      <div className="flex-1 space-y-4 overflow-y-auto">
        {/* Digest Name input */}
        <TextField
          required
          labelName="Digest Name"
          placeholder="e.g., Weekly Digest"
          value={form.digestName}
          onChange={(e) => setForm({ ...form, digestName: e.target.value })}
          className="w-full border rounded p-2"
        />

        {/* Frequency dropdown */}
        <CustomSelect
          value={form.frequency}
          onChange={(e) => setForm({ ...form, frequency: e.target.value })}
          options={[
            { value: 'daily', label: 'Daily' },
            { value: 'weekly', label: 'Weekly' },
            { value: 'monthly', label: 'Monthly' },
          ]}
          placeholder="Select frequency"
          showPlaceholderInMenu
          size="md"
        />

        {/* Time input */}
        <TextField
          required
          type="time"
          labelName="Time"
          value={form.time}
          onChange={(e) => setForm({ ...form, time: e.target.value })}
          className="w-full border rounded p-2"
        />
      </div>

      {/* Save button */}
      <div className="p-4 flex justify-end">
        <Button onClick={handleSave} color="primary">
          Save
        </Button>
      </div>
    </div>
  );
}
