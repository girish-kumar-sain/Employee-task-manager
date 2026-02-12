import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "./Navbar";

const Login = () => {
  const { login } = useContext(AuthContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("employee");

  return (
    <>
      <Navbar title="EMPLOYEE MANAGEMENT SYSTEM" />

      <div className="min-h-screen flex items-center justify-center">
        <div className="w-[380px] bg-zinc-900 border border-amber-500/40 rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-amber-400 text-center mb-4">
            Login
          </h2>

          <input
            className="w-full mb-3 px-4 py-2 rounded bg-black border border-amber-600/40"
            placeholder="Name"
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="w-full mb-3 px-4 py-2 rounded bg-black border border-amber-600/40"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <select
            className="w-full mb-5 px-4 py-2 rounded bg-black border border-amber-600/40"
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="employee">Employee</option>
            <option value="admin">Admin</option>
          </select>

          <button
            onClick={() => login(name, email, role)}
            className="w-full bg-amber-500 hover:bg-amber-600 text-black font-semibold py-2 rounded"
          >
            Login
          </button>
        </div>
      </div>
    </>
  );
};

export default Login;
