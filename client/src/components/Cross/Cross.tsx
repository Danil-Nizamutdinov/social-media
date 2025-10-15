import React from "react";
import styles from "./cross.module.scss";
import { useAppDispatch } from "src/hooks/redux";
import { toggleFalse } from "src/store/reducers/toggleSlice";

const Cross: React.FC = () => {
  const dispatch = useAppDispatch();
  const handleClick = () => {
    dispatch(toggleFalse());
  };
  return (
    <button className={styles.cross} type="button" onClick={handleClick} />
  );
};

export default Cross;
