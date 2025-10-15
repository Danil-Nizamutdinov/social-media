import React, { useState } from "react";
import ButtonText from "src/components/ButtonText/ButtonText";
import InputLine from "src/components/InputLine/InputLine";
import styles from "./name-update-f.module.scss";
import { useUpdateNameMutation } from "src/services/userService";
import { useAppDispatch, useAppSelector } from "src/hooks/redux";
import { setUser } from "src/store/reducers/userSlice";

interface NameUpdateFormProps {
  onClick: () => void;
}

const NameUpdateForm: React.FC<NameUpdateFormProps> = ({ onClick }) => {
  const [name, setName] = useState<string>("");

  const userId = useAppSelector((state) => state.userReducer.user?.id);

  const dispatch = useAppDispatch();

  const [updateName] = useUpdateNameMutation();

  const handleUpdateName = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!userId) return;

    const res = await updateName({ userId, name }).unwrap();
    dispatch(setUser(res));
    onClick();
  };

  return (
    <form onSubmit={handleUpdateName}>
      <div className={styles.form_item}>
        <InputLine
          value={name}
          setValue={setName}
          placeholder=""
          type="text"
          label="Имя"
        />
      </div>
      <div className={`${styles.form_item} ${styles.wrapper_button}`}>
        <ButtonText text="Отмена" handleOnClick={onClick} isSubmit={false} />
        <ButtonText text="Сохранить" handleOnClick={() => {}} isSubmit />
      </div>
    </form>
  );
};

export default NameUpdateForm;
