import React from "react";
import styles from "./account-info-i.module.scss";

interface AccountInfoItemProps {
  icon: string;
  label: string;
  value: string;
  isButton: boolean;
  onClick?: () => void;
}

const AccountInfoItem: React.FC<AccountInfoItemProps> = ({
  icon,
  label,
  value,
  isButton,
  onClick,
}) => {
  const content = (
    <div className={styles.item}>
      <div className={styles.item_info}>
        <img src={icon} alt="img" />
        <p className={styles.label}>{label}</p>
      </div>
      <p className={styles.value}>{value}</p>
    </div>
  );
  return isButton ? (
    <button className={styles.btn} onClick={onClick}>
      {content}{" "}
      <p className={styles.text}>Нажмите, чтобы изменить имя профиля</p>
    </button>
  ) : (
    content
  );
};

export default AccountInfoItem;
