import React from 'react';
import { type UseFormRegister, type FieldError } from 'react-hook-form';

interface TextAreaProps {
  label: string;
  name: string;
  register: UseFormRegister<any>;
  error?: FieldError;
  required?: boolean;
  placeholder?: string;
  maxLength?: number;
  rows?: number;
}

export const TextArea: React.FC<TextAreaProps> = ({
  label,
  name,
  register,
  error,
  required = false,
  placeholder,
  maxLength,
  rows = 4
}) => {
  return (
    <div className="form-field">
      <label htmlFor={name} className="form-label">
        {label} {required && <span className="required">*</span>}
      </label>
      <textarea
        id={name}
        rows={rows}
        {...register(name)}
        placeholder={placeholder}
        className={`form-textarea ${error ? 'error' : ''}`}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${name}-error` : undefined}
        maxLength={maxLength}
      />
      {error && (
        <small id={`${name}-error`} className="error-message">
          {error.message}
        </small>
      )}
    </div>
  );
};