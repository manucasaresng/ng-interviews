import React from 'react';

interface CustomCheckboxProps {
  checked: boolean;
  onChange: () => void;
  className?: string;
}

export const CustomCheckbox: React.FC<CustomCheckboxProps> = ({
  checked,
  onChange,
  className = '',
}) => {
  return (
    <div
      className={`custom-checkbox ${checked ? 'checked' : ''} ${className}`}
      onClick={onChange}
      role="checkbox"
      aria-checked={checked}
      tabIndex={0}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onChange();
        }
      }}
    >
      {checked && <span className="checkmark">✓</span>}
    </div>
  );
};
