'use client';

import { useState } from 'react';
import { TextField } from '@/cuteui/components/textfield';
import CustomSelect from '@/cuteui/components/custom-select';
import { Button } from '@/cuteui/components/button/button';

interface MultipleConditionFormProps {
  onSubmit: (data: {
    conditionName: string;
    rules: { id: string; property: string; operator: string; value: string }[];
  }) => void;
}

/**
 * Form for creating a Multiple Condition Node
 * Users can add multiple rules with property, operator, and value
 */
export default function MultipleConditionForm({ onSubmit }: MultipleConditionFormProps) {
  // State for condition name
  const [conditionName, setConditionName] = useState('');

  // State for rules; each rule has an id, property, operator, and value
  const [rules, setRules] = useState([
    { id: Date.now().toString(), property: '', operator: '', value: '' },
  ]);

  // Update a specific field of a rule by its id
  const updateRule = (id: string, field: string, value: string) => {
    setRules((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  // Add a new empty rule
  const addRule = () => {
    setRules((prev) => [
      ...prev,
      { id: Date.now().toString(), property: '', operator: '', value: '' },
    ]);
  };

  // Remove a rule by id
  const removeRule = (id: string) => {
    setRules((prev) => prev.filter((r) => r.id !== id));
  };

  // Save button handler
  const handleSave = () => {
    // Validate: condition name is required and all rules must be filled
    if (!conditionName.trim() || rules.some((r) => !r.property || !r.operator || !r.value)) return;

    // Pass data back to parent
    onSubmit({ conditionName, rules });
  };

  return (
    <div className="flex flex-col h-full">
      {/* Form fields container */}
      <div className="flex-1 space-y-4 overflow-y-auto p-2">
        {/* Condition Name input */}
        <TextField
          required
          labelName="Condition Name"
          placeholder="Platform check"
          value={conditionName}
          onChange={(e) => setConditionName(e.target.value)}
          className="w-full border rounded p-2"
        />

        {/* Dynamic rules */}
        {rules.map((rule, index) => (
          <div key={rule.id} className="p-3 rounded-lg border space-y-3 relative">
            {/* Rule header with remove button */}
            <div className="flex justify-between items-center">
              <p className="text-sm font-medium">Rule {index + 1}</p>
              {rules.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeRule(rule.id)}
                  className="text-xs text-red-500 hover:underline"
                >
                  Remove
                </button>
              )}
            </div>

            {/* Property selector */}
            <CustomSelect
              value={rule.property}
              onChange={(e) => updateRule(rule.id, 'property', e.target.value)}
              options={[
                { value: 'Region', label: 'Region' },
                { value: 'Usertype', label: 'Usertype' },
              ]}
              placeholder="Select property"
              showPlaceholderInMenu
              size="md"
            />

            {/* Operator selector */}
            <CustomSelect
              value={rule.operator}
              onChange={(e) => updateRule(rule.id, 'operator', e.target.value)}
              options={[
                { value: '==', label: 'Is equal to' },
                { value: '!=', label: 'Is not equal to' },
              ]}
              placeholder="Select operator"
              showPlaceholderInMenu
              size="md"
            />

            {/* Value input */}
            <TextField
              required
              labelName="Value"
              placeholder="Enter value"
              value={rule.value}
              onChange={(e) => updateRule(rule.id, 'value', e.target.value)}
              className="w-full border rounded p-2"
            />
          </div>
        ))}

        {/* Add new rule button */}
        <button
          type="button"
          onClick={addRule}
          className="text-sm text-emerald-600 hover:underline"
        >
          + Add another rule
        </button>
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
