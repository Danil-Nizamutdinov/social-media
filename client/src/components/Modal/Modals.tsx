import React from "react";
import { useAppSelector } from "src/hooks/redux";
import { ActiveToggle } from "src/types/main";
import Modal from "./Modal";
import Menu from "./Menu/Menu";
import Auth from "./Auth/Auth";
import Settings from "./Settings/Settings";

const Modals: React.FC = () => {
  const activeToggle = useAppSelector(
    (state) => state.toggleReducer.activeToggle
  );

  return (
    <div>
      <Modal isModal={activeToggle === ActiveToggle.MENU}>
        <Menu />
      </Modal>

      {activeToggle === ActiveToggle.AUTH && (
        <Modal isModal={activeToggle === ActiveToggle.AUTH}>
          <Auth />
        </Modal>
      )}
      {activeToggle === ActiveToggle.SETTINGS && (
        <Modal isModal={activeToggle === ActiveToggle.SETTINGS}>
          <Settings />
        </Modal>
      )}
    </div>
  );
};

export default Modals;
