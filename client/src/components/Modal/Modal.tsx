import React, { type ReactNode } from "react";
import { useAppDispatch } from "src/hooks/redux";
import { toggleFalse } from "src/store/reducers/toggleSlice";
import styles from "./modal.module.scss";

interface Children {
  children: ReactNode;
  isModal: boolean;
}

const Modal: React.FC<Children> = ({ children, isModal }) => {
  const dispatch = useAppDispatch();

  return (
    <div
      className={`${styles.modal} ${isModal && styles.modal_active}`}
      onClick={() => dispatch(toggleFalse())}
    >
      <div onClick={(e) => e.stopPropagation()}>{children}</div>
    </div>
  );
};

export default Modal;
