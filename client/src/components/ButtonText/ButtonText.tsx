import React from "react";
import styles from "./btn-text.module.scss";

interface ButtonTextProps {
  text: string;
  handleOnClick: () => void;
  isSubmit: boolean;
}

const ButtonText: React.FC<ButtonTextProps> = ({
  text,
  handleOnClick,
  isSubmit,
}) => {
  return (
    <button
      type={isSubmit ? "submit" : "button"}
      onClick={handleOnClick}
      className={styles.btn}
    >
      {text}
    </button>
  );
};

export default ButtonText;
