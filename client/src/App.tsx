import React, { useEffect } from "react";
import styles from "./app.module.scss";
import { Outlet } from "react-router-dom";
import MenuToggle from "./components/MenuToggle/MenuToggle";
import Modals from "./components/Modal/Modals";
import { checkAuth } from "./store/reducers/ActionCreators/UserAC";
import { useAppDispatch } from "./hooks/redux";

const App: React.FC = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (localStorage.getItem("token")) {
      dispatch(checkAuth());
    }
  }, [dispatch]);

  return (
    <div className={styles.container}>
      <Modals />
      <MenuToggle />
      <Outlet />
    </div>
  );
};

export default App;
