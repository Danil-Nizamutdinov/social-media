import React, { useState } from "react";
import cameraIcon from "src/assets/camera.svg";
import styles from "./avatar-upload.module.scss";
import AvatarUploadForm from "./AvatarUploadForm/AvatarUploadForm";

const AvatarUpload: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [toggleAva, setToggleAva] = useState<boolean>(false);

  const onChangeFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { files } = e.target;
    if (files && files.length > 0) {
      const selectedFile = files[0];
      setFile(selectedFile);
      const fileUrl = URL.createObjectURL(selectedFile);
      setPreviewUrl(fileUrl);

      setToggleAva(true);
    }
  };
  return (
    <div>
      <label className={styles.label}>
        <img src={cameraIcon} alt="img" />
        <p>Изменить фото профиля</p>
        <input
          type="file"
          accept=".jpg, .jpeg, .png, image/jpeg, image/png"
          onChange={onChangeFile}
        />
      </label>
      {previewUrl && file && (
        <AvatarUploadForm
          isModal={toggleAva}
          toggleFalse={() => setToggleAva(false)}
          file={file}
          previewUrl={previewUrl}
        />
      )}
    </div>
  );
};

export default AvatarUpload;
