import React from 'react';

export const Input = ({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  required = false,
  className = '',
  rows = 4,
  options = [], // Used when type is 'select'
  ...props
}) => {
  const isTextArea = type === 'textarea';
  const isSelect = type === 'select';

  return (
    <div className={`form-group ${className}`}>
      {label && (
        <label className="form-label">
          {label} {required && <span style={{ color: 'var(--danger)' }}>*</span>}
        </label>
      )}

      {isTextArea ? (
        <textarea
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="textarea-field"
          rows={rows}
          required={required}
          {...props}
        />
      ) : isSelect ? (
        <select
          value={value}
          onChange={onChange}
          className="select-field"
          required={required}
          {...props}
        >
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {options.map((opt, i) => (
            <option key={i} value={typeof opt === 'string' ? opt : opt.value}>
              {typeof opt === 'string' ? opt : opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="input-field"
          required={required}
          {...props}
        />
      )}

      {error && (
        <span style={{ fontSize: '0.75rem', color: 'var(--danger)', marginTop: '2px', fontWeight: '500' }}>
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;
