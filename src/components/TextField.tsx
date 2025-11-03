import React from 'react';
import { type UseFormRegister, type FieldError } from 'react-hook-form';

interface TextFieldProps {
  label: string;
  name: string;
  type?: 'text' | 'email' | 'number';
  register: UseFormRegister<any>;
  error?: FieldError;
  required?: boolean;
  placeholder?: string;
}

export const TextField: React.FC<TextFieldProps> = ({
  label,
  name,
  type = 'text',
  register,
  error,
  required = false,
  placeholder
}) => {
  return (
    <div className="form-field">
      <label htmlFor={name} className="form-label">
        {label} {required && <span className="required">*</span>}
      </label>
      <input
        id={name}
        type={type}
        {...register(name)}
        placeholder={placeholder}
        className={`form-input ${error ? 'error' : ''}`}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {error && (
        <small id={`${name}-error`} className="error-message">
          {error.message}
        </small>
      )}
    </div>
  );
};