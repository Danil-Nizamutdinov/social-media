import React, { useState } from "react";
import ButtonText from "src/components/ButtonText/ButtonText";
import InputLine from "src/components/InputLine/InputLine";
import styles from "./name-update-f.module.scss";

interface NameUpdateFormProps {
  onClick: () => void;
}

const NameUpdateForm: React.FC<NameUpdateFormProps> = ({ onClick }) => {
  const [name, setName] = useState<string>("");

  return (
    <form>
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
        <ButtonText text="Отмена" handleOnClick={onClick} />
        <ButtonText text="Сохранить" handleOnClick={() => {}} />
      </div>
    </form>
  );
};

export default NameUpdateForm;
