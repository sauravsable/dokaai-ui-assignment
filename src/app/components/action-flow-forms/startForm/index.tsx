'use client';

import { useState } from 'react';
import { useWorkflow } from '@/providers/workflow-context-provider';
import { TextField } from '@/cuteui/components/textfield';
import CustomSelect from '@/cuteui/components/custom-select';
import { Button } from '@/cuteui/components/button/button';

/**
 * Form component for creating a Start Node in the workflow
 * - Collects basic workflow info: name, description, tag, notification type
 * - Updates workflow context on save
 */
export default function StartNodeForm({ onSubmit }: { onSubmit: (data: any) => void }) {
  // Form state
  const [form, setForm] = useState({
    name: '',
    description: '',
    tag: '',
    notificationType: '',
  });

  // Access workflow context to set workflow name and description
  const { setWorkflowName, setWorkflowDescription } = useWorkflow();

  // Handle saving the form
  const handleSave = () => {
    if (!form.name.trim()) return; // simple validation: require name
    setWorkflowName(form.name);
    setWorkflowDescription(form.description);
    onSubmit(form); // call parent callback to add node
  };

  return (
    <div className="flex flex-col h-full">
      {/* Form fields */}
      <div className="flex-1 space-y-2 overflow-y-auto p-2">
        {/* Name input */}
        <TextField
          required
          labelName="Name"
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full rounded p-4 mb-2"
        />

        {/* Description input */}
        <TextField
          required
          labelName="Description"
          type="text"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full rounded p-4 mb-2"
        />

        {/* Tag selector */}
        <h6 className="text-black font-light text-sm">Tag</h6>
        <CustomSelect
          value={form.tag}
          onChange={(e) => setForm({ ...form, tag: e.target.value })}
          options={[
            { value: 'Marketing', label: 'Marketing' },
            { value: 'Sales', label: 'Sales' },
            { value: 'Design', label: 'Design' },
          ]}
          placeholder="Tag"
          showPlaceholderInMenu
          size="md"
        />

        {/* Notification type selector */}
        <h6 className="text-black font-light text-sm">Notification Type</h6>
        <CustomSelect
          value={form.notificationType}
          onChange={(e) => setForm({ ...form, notificationType: e.target.value })}
          options={[
            { value: 'Email', label: 'Email' },
            { value: 'SMS', label: 'SMS' },
            { value: 'Push', label: 'Push Notification' },
          ]}
          placeholder="Notification Type"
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
