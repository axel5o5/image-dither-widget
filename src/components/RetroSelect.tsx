import React, { useState } from 'react';

interface RetroSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  disabled?: boolean;
}

export function RetroSelect({ value, onChange, options, disabled = false }: RetroSelectProps) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find(opt => opt.value === value);

  const handleOptionClick = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        disabled={disabled}
        style={{
          width: '100%',
          padding: '4px 8px',
          border: '2px outset #c0c0c0',
          background: disabled ? '#a5a5a5' : '#c0c0c0',
          color: disabled ? '#808080' : '#000',
          fontSize: '12px',
          fontFamily: 'Chicago, monospace',
          cursor: disabled ? 'default' : 'pointer',
          textAlign: 'left',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          minHeight: '20px'
        }}
        className={disabled ? '' : 'clickyblinky'}
      >
        <span>{selectedOption?.label || 'Select...'}</span>
        <span style={{ fontSize: '8px' }}>▼</span>
      </button>

      {isOpen && !disabled && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: '#c0c0c0',
            border: '2px outset #c0c0c0',
            zIndex: 1000,
            maxHeight: '200px',
            overflowY: 'auto'
          }}
        >
          {options.map((option) => (
            <div
              key={option.value}
              onClick={() => handleOptionClick(option.value)}
              style={{
                padding: '4px 8px',
                fontSize: '12px',
                fontFamily: 'Chicago, monospace',
                cursor: 'pointer',
                background: option.value === value ? '#0000ff' : 'transparent',
                color: option.value === value ? '#fff' : '#000',
                borderBottom: '1px solid #808080'
              }}
              onMouseEnter={(e) => {
                if (option.value !== value) {
                  e.currentTarget.style.background = '#e0e0e0';
                }
              }}
              onMouseLeave={(e) => {
                if (option.value !== value) {
                  e.currentTarget.style.background = 'transparent';
                }
              }}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}