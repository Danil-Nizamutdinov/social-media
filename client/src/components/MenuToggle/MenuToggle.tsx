import React from "react";
import styles from "./menu-toggle.module.scss";
import { useAppDispatch } from "src/hooks/redux";
import { toggle } from "src/store/reducers/toggleSlice";
import { ActiveToggle } from "src/types/main";

const MenuToggle: React.FC = () => {
  const dispatch = useAppDispatch();

  const handleClick = () => {
    dispatch(toggle(ActiveToggle.MENU));
  };

  return (
    <div className={styles.menu} onClick={handleClick}>
      <span />
    </div>
  );
};

export default MenuToggle;
