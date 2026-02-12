import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import Login from "./components/Login";
import AdminDashboard from "./components/AdminDashboard";
import EmployeeDashboard from "./components/EmployeeDashboard";

const App = () => {
  const { user } = useContext(AuthContext);

  if (!user) return <Login />;

  return user.role === "admin" ? <AdminDashboard /> : <EmployeeDashboard />;
};

export default App;
