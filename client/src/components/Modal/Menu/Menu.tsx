import React from "react";
import styles from "./menu.module.scss";
import Cross from "src/components/Cross/Cross";
import userIcon from "src/assets/user.svg";
import Nav from "./Nav/Nav";
import Profile from "./Profile/Profile";
import { useAppDispatch, useAppSelector } from "src/hooks/redux";
import { toggle } from "src/store/reducers/toggleSlice";
import { ActiveToggle } from "src/types/main";

const Menu: React.FC = () => {
  const isAuth = useAppSelector((state) => state.userReducer.isAuth);
  const dispatch = useAppDispatch();

  const authToggle = () => {
    dispatch(toggle(ActiveToggle.AUTH));
  };

  return (
    <section className={styles.wrapper}>
      <div className={styles.user_info}>
        {isAuth ? (
          <Profile />
        ) : (
          <button type="button" className={styles.btn} onClick={authToggle}>
            <img src={userIcon} alt="img" />
            войти
          </button>
        )}
        <Cross />
      </div>
      <div>
        <Nav />
      </div>
    </section>
  );
};

export default Menu;
