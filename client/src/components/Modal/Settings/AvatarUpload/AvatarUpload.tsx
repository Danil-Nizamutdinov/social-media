import React from "react";
import cameraIcon from "src/assets/camera.svg";
import styles from "./avatar-upload.module.scss";

const AvatarUpload: React.FC = () => {
  return (
    <label className={styles.label}>
      <img src={cameraIcon} alt="img" />
      <p>Изменить фото профиля</p>
      <input type="file" accept=".jpg, .jpeg, .png, image/jpeg, image/png" />
    </label>
  );
};

export default AvatarUpload;
