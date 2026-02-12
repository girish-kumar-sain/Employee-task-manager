import { createContext, useEffect, useMemo, useState } from "react";
import { getData, setData, removeData } from "../utils/LocalStorage";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);

  // ✅ Restore state from localStorage on mount
  useEffect(() => {
    setUser(getData("user"));
    setTasks(getData("tasks") || []);
  }, []);

  const login = (name, email, role) => {
  const loggedUser = { name, email, role };
  setUser(loggedUser);
  setData("user", loggedUser);
};


  const logout = () => {
    removeData("user"); // ✅ do NOT clear everything
    setUser(null);
  };

  const addTask = (task) => {
    const updatedTasks = [...tasks, task];
    setTasks(updatedTasks);
    setData("tasks", updatedTasks);
  };

  // ✅ Memoize context value to avoid re-renders
  const value = useMemo(
    () => ({ user, login, logout, tasks, addTask }),
    [user, tasks]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
