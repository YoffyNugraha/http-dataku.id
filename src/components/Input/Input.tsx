import React from 'react';
import styles from '../../styles/Input.module.css';

interface InputProps {
  id: string;
  name: string;
  type: string;
  pattern?: string;
  placeholder?: string;
  value?: string;
  'aria-disabled'?: boolean;
  'aria-invalid'?: boolean;
  'aria-describedby'?: string;
  'data-testid'?: string;
  className?: string;
}

const Input: React.FC<InputProps> = ({
  id,
  name,
  type,
  pattern = '',
  placeholder = '',
  value = '',
  'aria-disabled': ariaDisabled = false,
  'aria-invalid': ariaInvalid = false,
  'aria-describedby': ariaDescribedby,
  'data-testid': dataTestId,
  className = '',
}) => {
  return (
    <input
      aria-disabled={ariaDisabled}
      aria-invalid={ariaInvalid}
      aria-describedby={ariaDescribedby}
      className={`${styles.input} ${styles.md} ${className}`}
      id={id}
      name={name}
      type={type}
      pattern={pattern}
      placeholder={placeholder}
      data-testid={dataTestId}
      defaultValue={value}
    />
  );
};

export default Input;
