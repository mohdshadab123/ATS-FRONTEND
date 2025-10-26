// src/components/common/Inputs.tsx

import React from "react";

// --- Types ---

export type InputFieldProps = {
  label: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  name?: string;
};

export const InputField: React.FC<InputFieldProps> = ({ label, placeholder, type = "text", required = false, value, onChange, name }) => (
  <div className="mb-4">
    <label className="block text-gray-700 text-sm font-semibold mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150"
      value={value}
      onChange={onChange}
    />
  </div>
);

export type SelectFieldProps = {
  label: string;
  options: { value: string; label: string }[];
  required?: boolean;
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLSelectElement>;
  name?: string;
};

export const SelectField: React.FC<SelectFieldProps> = ({ label, options, required = false, value, onChange, name }) => (
  <div className="mb-4">
    <label className="block text-gray-700 text-sm font-semibold mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <select
      name={name}
      value={value}
      onChange={onChange}
      className="w-full p-2 border border-gray-300 bg-white rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150"
    >
      <option value="" disabled>
        Select {label}
      </option>
      {options.map((opt, index) => (
        <option key={index} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  </div>
);