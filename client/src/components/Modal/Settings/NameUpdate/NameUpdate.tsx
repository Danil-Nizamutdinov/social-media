import React from "react";
import styles from "./name-update.module.scss";
import arrow from "src/assets/expand-arrow.svg";
import ButtonImg from "src/components/ButtonImg/ButtonImg";
import NameUpdateForm from "./NameUpdateForm/NameUpdateForm";

interface NameUpdateProps {
  isModal: boolean;
  toggleFalse: () => void;
}

const NameUpdate: React.FC<NameUpdateProps> = ({ isModal, toggleFalse }) => {
  return (
    <div
      className={`${styles.modal} ${isModal && styles.modal_active}`}
      onClick={toggleFalse}
    >
      <div onClick={(e) => e.stopPropagation()}>
        <section className={styles.wrapper}>
          <header className={styles.header}>
            <ButtonImg img={arrow} handleOnClick={toggleFalse} />
            <h1 className={styles.title}>Редактирование имени</h1>
          </header>
          <NameUpdateForm onClick={toggleFalse} />
        </section>
      </div>
    </div>
  );
};

export default NameUpdate;
