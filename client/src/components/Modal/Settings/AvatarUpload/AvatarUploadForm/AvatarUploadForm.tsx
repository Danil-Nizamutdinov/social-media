import React from "react";
import styles from "./avatar-upload-f.module.scss";
import arrow from "src/assets/expand-arrow.svg";
import ButtonImg from "src/components/ButtonImg/ButtonImg";
import ButtonText from "src/components/ButtonText/ButtonText";
import { useAppDispatch, useAppSelector } from "src/hooks/redux";
import { useUpdateAvatarMutation } from "src/services/userService";
import { setUser } from "src/store/reducers/userSlice";

interface Props {
  isModal: boolean;
  toggleFalse: () => void;
  file: File;
  previewUrl: string;
}

const AvatarUploadForm: React.FC<Props> = ({
  isModal,
  toggleFalse,
  file,
  previewUrl,
}) => {
  const userId = useAppSelector((state) => state.userReducer.user?.id);

  const dispatch = useAppDispatch();

  const [updateAvatar] = useUpdateAvatarMutation();

  const handleUpdateAvatar = async () => {
    if (!userId) return;

    const formData: FormData = new FormData();
    formData.append("userId", `${userId}`);
    formData.append("ava", file);

    const res = await updateAvatar(formData).unwrap();

    dispatch(setUser(res));
    toggleFalse();
  };

  return (
    <div
      className={`${styles.modal} ${isModal && styles.modal_active}`}
      onClick={toggleFalse}
    >
      <div onClick={(e) => e.stopPropagation()}>
        <section className={styles.wrapper}>
          <header className={styles.header}>
            <ButtonImg img={arrow} handleOnClick={toggleFalse} />
            <h1 className={styles.title}>Редактирование фото</h1>
          </header>

          <div className={styles.wrapper_img}>
            <img src={previewUrl} alt="Preview" className={styles.preview} />
          </div>

          <div className={styles.wrapper_button}>
            <ButtonText
              text="Отмена"
              handleOnClick={toggleFalse}
              isSubmit={false}
            />
            <ButtonText
              text="Сохранить"
              handleOnClick={handleUpdateAvatar}
              isSubmit
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default AvatarUploadForm;
