import React from "react";
import styles from "./btn-text.module.scss";

interface ButtonTextProps {
  text: string;
  handleOnClick: () => void;
}

const ButtonText: React.FC<ButtonTextProps> = ({ text, handleOnClick }) => {
  return (
    <button type="button" onClick={handleOnClick} className={styles.btn}>
      {text}
    </button>
  );
};

export default ButtonText;
