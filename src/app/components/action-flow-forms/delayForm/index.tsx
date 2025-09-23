'use client';

import React, { useState } from 'react';
import { TextField } from '@/cuteui/components/textfield';
import CustomSelect from '@/cuteui/components/custom-select';
import { Button } from '@/cuteui/components/button/button';

interface DelaysNodeFormProps {
  onSubmit: (data: { delayName: string; duration: string; unit: string }) => void;
}

/**
 * Form component for configuring a Delay Node in the workflow.
 * Allows the user to set:
 * - Name of the delay
 * - Duration (numeric input)
 * - Unit of time (minutes, hours, days)
 */
export default function DelaysNodeForm({ onSubmit }: DelaysNodeFormProps) {
  // Form state
  const [form, setForm] = useState({
    delayName: '', // name of the delay
    duration: '', // duration value
    unit: 'minutes', // default unit
  });

  // Save handler
  const handleSave = () => {
    // Validate: ensure delayName and duration are provided
    if (!form.delayName.trim() || !form.duration.trim()) return;

    // Pass the form data to parent component
    onSubmit(form);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Form fields container */}
      <div className="flex-1 space-y-4 overflow-y-auto p-2">
        {/* Delay Name input */}
        <TextField
          required
          labelName="Delay Name"
          placeholder="e.g., Wait before sending email"
          value={form.delayName}
          onChange={(e) => setForm({ ...form, delayName: e.target.value })}
          className="w-full border rounded p-2"
        />

        {/* Duration input */}
        <TextField
          required
          type="number"
          labelName="Duration"
          placeholder="e.g., 2"
          value={form.duration}
          onChange={(e) => setForm({ ...form, duration: e.target.value })}
          className="w-full border rounded p-2"
        />

        {/* Unit dropdown */}
        <CustomSelect
          value={form.unit}
          onChange={(e) => setForm({ ...form, unit: e.target.value })}
          options={[
            { value: 'minutes', label: 'Minutes' },
            { value: 'hours', label: 'Hours' },
            { value: 'days', label: 'Days' },
          ]}
          placeholder="Select unit"
          showPlaceholderInMenu
          size="md"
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
