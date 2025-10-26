// src/components/common/SelectField.tsx

import React from "react";
import { SelectFieldProps } from "../../types";

const SelectField: React.FC<SelectFieldProps> = ({ label, options, required = false, value, onChange, name }) => (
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

export default SelectField;