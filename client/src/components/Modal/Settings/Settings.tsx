import React, { useState } from "react";
import styles from "./settings.module.scss";
import { useAppSelector } from "src/hooks/redux";
import Cross from "src/components/Cross/Cross";
import { urlStatic } from "src/vars";
import emailIcon from "src/assets/email.svg";
import nameIcon from "src/assets/name.svg";
import userIcon from "src/assets/user_white.svg";
import AvatarUpload from "./AvatarUpload/AvatarUpload";
import AccountInfoItem from "./AccountInfoItem/AccountInfoItem";
import NameUpdate from "./NameUpdate/NameUpdate";
import Loading from "src/components/Loading/Loading";

const Settings: React.FC = () => {
  const [toggleName, setToggleName] = useState<boolean>(false);
  const user = useAppSelector((state) => state.userReducer.user);

  if (!user) return <Loading />;

  return (
    <>
      <NameUpdate
        isModal={toggleName}
        toggleFalse={() => setToggleName(false)}
      />
      <section className={styles.wrapper}>
        <span className={styles.cross}>
          <Cross />
        </span>
        <div className={styles.user_info}>
          <div className={styles.ava_name}>
            <div>
              <img src={urlStatic + user.avatar} alt="img" />
              <p>{user.name}</p>
            </div>
          </div>
          <div className={styles.change_ava}>
            <AvatarUpload />
          </div>
          <div className={styles.account_section}>
            <h1 className={styles.title}>Аккаунт</h1>
            <div className={styles.item}>
              <AccountInfoItem
                icon={nameIcon}
                label="Имя"
                value={user.name}
                isButton={true}
                onClick={() => setToggleName(true)}
              />
            </div>
            <div className={styles.item}>
              <AccountInfoItem
                icon={emailIcon}
                label="Email"
                value={user.email}
                isButton={false}
              />
            </div>
            <div className={styles.item}>
              <AccountInfoItem
                icon={userIcon}
                label="Login"
                value={user.login}
                isButton={false}
              />
            </div>
          </div>
          <div className={styles.info}>
            <p>C помощью login другие люди смогут связаться с вами</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Settings;
