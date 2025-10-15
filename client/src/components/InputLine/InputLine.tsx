import React from "react";
import styles from "./Input-line.module.scss";

interface InputLineProps {
  value: string;
  setValue: (value: string) => void;
  placeholder: string;
  type: string;
  onKeyDown?: (e: React.KeyboardEvent) => void;
  label: string;
}

const InputLine: React.FC<InputLineProps> = ({
  value,
  setValue,
  placeholder,
  type,
  onKeyDown,
  label,
}) => {
  return (
    <div className={styles.wrapper}>
      <label className={styles.label}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className={styles.input}
        onKeyDown={onKeyDown}
      />
    </div>
  );
};

export default InputLine;
