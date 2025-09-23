'use client';

import React, { useState } from 'react';
import { TextField } from '@/cuteui/components/textfield';
import CustomSelect from '@/cuteui/components/custom-select';
import { Button } from '@/cuteui/components/button/button';

interface ScheduleNodeFormProps {
  // Callback when form is submitted
  onSubmit: (data: { scheduleName: string; date: string; time: string; repeat: string }) => void;
}

/**
 * Form component for creating a Schedule Node
 * Collects schedule name, date, time, and repeat option
 */
export default function ScheduleNodeForm({ onSubmit }: ScheduleNodeFormProps) {
  // Form state
  const [form, setForm] = useState({
    scheduleName: '',
    date: '',
    time: '09:00', // default time
    repeat: 'none', // default repeat
  });

  // Handle save button click
  const handleSave = () => {
    if (!form.scheduleName.trim()) return; // simple validation: name is required
    onSubmit(form); // call parent callback to add node
  };

  return (
    <div className="flex flex-col h-full">
      {/* Form fields */}
      <div className="flex-1 space-y-4 overflow-y-auto">
        {/* Schedule Name input */}
        <TextField
          required
          labelName="Schedule Name"
          placeholder="e.g., Launch Reminder"
          value={form.scheduleName}
          onChange={(e) => setForm({ ...form, scheduleName: e.target.value })}
          className="w-full border rounded p-2"
        />

        {/* Date input */}
        <TextField
          required
          type="date"
          labelName="Date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          className="w-full border rounded p-2"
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

        {/* Repeat selection */}
        <CustomSelect
          value={form.repeat}
          onChange={(e) => setForm({ ...form, repeat: e.target.value })}
          options={[
            { value: 'none', label: 'None' },
            { value: 'daily', label: 'Daily' },
            { value: 'weekly', label: 'Weekly' },
            { value: 'monthly', label: 'Monthly' },
          ]}
          placeholder="Select repeat"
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
