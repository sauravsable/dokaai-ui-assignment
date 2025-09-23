'use client';

import { Button } from '@/cuteui/components/button/button';
import CustomSelect from '@/cuteui/components/custom-select';
import SearchDropdown from '@/cuteui/components/dropDownSearch';
import { RadioButton } from '@/cuteui/components/radio';
import { useState } from 'react';

interface RecipientNodeFormProps {
  onSubmit: (data: { customerPool: string; selectionType: string; targetAudience: string }) => void;
}

/**
 * Form component for creating a Recipient Node
 * Allows selecting a customer pool, target audience, and selection type
 */
export default function RecipientNodeForm({ onSubmit }: RecipientNodeFormProps) {
  // Form state
  const [form, setForm] = useState({
    customerPool: 'Instagram', // default customer pool
    selectionType: 'Cohorts', // default selection type
    targetAudience: 'Active users', // default target audience
  });

  // Handle Save button click
  const handleSave = () => {
    // Simple validation: ensure required fields are filled
    if (!form.customerPool.trim() || !form.targetAudience.trim()) return;
    onSubmit(form); // Call parent callback to add node
  };

  return (
    <div className="flex flex-col h-full">
      {/* Form fields container */}
      <div className="flex-1 space-y-4 overflow-y-auto">
        {/* Customer Pool Select */}
        <div>
          <h6 className="text-black font-normal text-sm mb-2">Customer Pool</h6>
          <CustomSelect
            value={form.customerPool}
            onChange={(e) => setForm({ ...form, customerPool: e.target.value })}
            options={[
              { value: 'Instagram', label: 'Instagram' },
              { value: 'Facebook', label: 'Facebook' },
              { value: 'Twitter', label: 'Twitter' },
            ]}
            placeholder="Customer Pool"
            showPlaceholderInMenu
            size="md"
          />
        </div>

        {/* Target Audience Dropdown */}
        <div>
          <label className="block text-sm font-medium text-black">Target Audience</label>
          <div className="relative mt-2">
            <SearchDropdown
              list={['Students', 'Working Professionals', 'Founders', 'Freelancers', 'Enterprises']}
              setSelectedItem={(item) => setForm({ ...form, targetAudience: item })}
              dropdownTitle={form.targetAudience || 'Select Audience'}
              isSearchEnabled={true}
              className="w-full"
            />
          </div>
          <p className="text-sm text-green-600 mt-1">
            Selected target audience: <span className="font-semibold">{form.targetAudience}</span>
          </p>
        </div>

        {/* Selection Type Radio Buttons */}
        <div>
          <RadioButton
            label=""
            name="selectionType"
            options={[
              { value: 'Cohorts', label: 'Cohorts' },
              { value: 'Target Audience', label: 'Target Audience' },
              { value: 'Payload based', label: 'Payload based' },
            ]}
            value={form.selectionType}
            onChange={(_, value) => setForm({ ...form, selectionType: value })}
          />
        </div>
      </div>

      {/* Save button */}
      <div className="p-4 flex justify-end">
        <Button onClick={handleSave} color="primary" variant="contained">
          Save
        </Button>
      </div>
    </div>
  );
}
