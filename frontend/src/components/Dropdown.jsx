import React, { useState, useRef, useEffect } from 'react';
import { FiChevronDown, FiCheck } from 'react-icons/fi';
import './Dropdown.css';

const Dropdown = ({
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  required = false,
  className = '',
  icon: Icon,
  disabled = false,
  name,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Normalize options to support both string array and object array [{ value, label, icon }]
  const normalizedOptions = options.map((opt) => {
    if (typeof opt === 'string') {
      return { value: opt, label: opt };
    }
    return opt;
  });

  // Find currently selected option
  const selectedOption = normalizedOptions.find((opt) => opt.value === value);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (optionValue) => {
    if (onChange) {
      onChange({ target: { name, value: optionValue } });
    }
    setIsOpen(false);
  };

  return (
    <div className={`custom-dropdown-container ${className}`} ref={dropdownRef}>
      {/* Hidden input for HTML form validation */}
      <input
        type="text"
        name={name}
        tabIndex={-1}
        required={required}
        value={value || ''}
        className="hidden-validation-input"
        onChange={() => {}}
      />

      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
        className={`dropdown-trigger-btn ${isOpen ? 'active-trigger' : ''} ${disabled ? 'disabled-trigger' : ''}`}
      >
        <div className="trigger-left-content">
          {Icon && <span className={`trigger-icon ${selectedOption ? 'active-icon' : ''}`}>{Icon}</span>}
          <span className={`trigger-label ${selectedOption ? 'selected-text' : 'placeholder-text'}`}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </div>
        <FiChevronDown className={`trigger-chevron ${isOpen ? 'rotate' : ''}`} />
      </button>

      {isOpen && (
        <div className="dropdown-menu-list">
          {normalizedOptions.length > 0 ? (
            <div className="menu-list-wrapper">
              {normalizedOptions.map((option) => {
                const isSelected = option.value === value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleSelect(option.value)}
                    className={`dropdown-menu-item ${isSelected ? 'selected-item' : ''}`}
                  >
                    <div className="menu-item-left">
                      {option.icon && <span className="menu-item-icon">{option.icon}</span>}
                      <span>{option.label}</span>
                    </div>
                    {isSelected && <FiCheck className="menu-item-checkmark" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="empty-dropdown-message">No options available</div>
          )}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
