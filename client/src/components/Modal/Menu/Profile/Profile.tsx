import React from "react";
import styles from "./profile.module.scss";
import { useAppDispatch, useAppSelector } from "src/hooks/redux";
import { urlStatic } from "src/vars";
import settings from "src/assets/settings.svg";
import userIcon from "src/assets/user.svg";
import { logout } from "src/store/reducers/ActionCreators/UserAC";
import { toggle } from "src/store/reducers/toggleSlice";
import { ActiveToggle } from "src/types/main";
import Loading from "src/components/Loading/Loading";

const Profile: React.FC = () => {
  const user = useAppSelector((state) => state.userReducer.user);

  const dispatch = useAppDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleSettings = () => {
    dispatch(toggle(ActiveToggle.SETTINGS));
  };

  if (!user) return <Loading />;

  return (
    <div className={styles.wrapper}>
      <div className={styles.profile}>
        <img src={urlStatic + user.avatar} alt="img" />
        <div>
          <p className={styles.name}>{user.name}</p>
          <p className={styles.email}>{user.email}</p>
        </div>
      </div>
      <div>
        <button
          type="button"
          className={`${styles.btn} ${styles.btn_settings}`}
          onClick={handleSettings}
        >
          <img src={settings} alt="img" />
          Настройки профиля
        </button>
        <button type="button" className={styles.btn} onClick={handleLogout}>
          <img src={userIcon} alt="img" />
          выйти
        </button>
      </div>
    </div>
  );
};

export default Profile;
