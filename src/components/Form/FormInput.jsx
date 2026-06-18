import React from 'react';

function FormInput({ label, type = 'text', value, onChange, placeholder, error, required, disabled, options, name, min, step }) {
  const inputId = `form-${name || label}`;

  if (type === 'select') {
    return (
      <div style={{ marginBottom: 16 }}>
        {label && <label className="form-label-custom" htmlFor={inputId}>{label} {required && <span style={{ color: 'var(--accent-rose)' }}>*</span>}</label>}
        <select
          id={inputId}
          className={`form-control-custom form-select-custom ${error ? 'border-danger' : ''}`}
          value={value}
          onChange={onChange}
          disabled={disabled}
          name={name}
        >
          <option value="">{placeholder || 'Chọn...'}</option>
          {options && options.map((opt, i) => (
            <option key={i} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        {error && <div className="form-error">{error}</div>}
      </div>
    );
  }

  if (type === 'textarea') {
    return (
      <div style={{ marginBottom: 16 }}>
        {label && <label className="form-label-custom" htmlFor={inputId}>{label} {required && <span style={{ color: 'var(--accent-rose)' }}>*</span>}</label>}
        <textarea
          id={inputId}
          className={`form-control-custom ${error ? 'border-danger' : ''}`}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          name={name}
          rows={3}
        />
        {error && <div className="form-error">{error}</div>}
      </div>
    );
  }

  return (
    <div style={{ marginBottom: 16 }}>
      {label && <label className="form-label-custom" htmlFor={inputId}>{label} {required && <span style={{ color: 'var(--accent-rose)' }}>*</span>}</label>}
      <input
        id={inputId}
        type={type}
        className={`form-control-custom ${error ? 'border-danger' : ''}`}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        name={name}
        min={min}
        step={step}
      />
      {error && <div className="form-error">{error}</div>}
    </div>
  );
}

export default FormInput;
