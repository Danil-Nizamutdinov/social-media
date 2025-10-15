import React from "react";
import { ActiveToggle, type INavLink } from "src/types/main";
import message from "src/assets/message.svg";
import video from "src/assets/video.svg";
import musical from "src/assets/musical-note.svg";
import contact from "src/assets/contact.svg";
import { useAppDispatch } from "src/hooks/redux";
import { toggle } from "src/store/reducers/toggleSlice";
import styles from "./nav.module.scss";
import NavItem from "./NavItem/NavItem";

const navLinks: INavLink[] = [
  { to: "chats", img: message, name: "Сообщение" },
  { to: "video", img: video, name: "Видео" },
  { to: "musical", img: musical, name: "Музыка" },
];

const Nav: React.FC = () => {
  const dispatch = useAppDispatch();

  const handleContact = () => {
    dispatch(toggle(ActiveToggle.CONTACT));
  };

  return (
    <nav className={styles.nav}>
      <button
        className={styles.link_item}
        type="button"
        onClick={handleContact}
      >
        <img src={contact} alt={contact} />
        Контакты
      </button>
      {navLinks.map((link) => (
        <NavItem to={link.to} img={link.img} name={link.name} key={link.name} />
      ))}
    </nav>
  );
};

export default Nav;
