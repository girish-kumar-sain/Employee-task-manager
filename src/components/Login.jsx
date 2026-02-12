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
      {/* Stylish Title */}
      <h1 className="absolute top-24 left-1/2 -translate-x-1/2
               text-4xl md:text-5xl
               title-font text-amber-400 
               tracking-widest 
               drop-shadow-[0_0_20px_rgba(251,191,36,0.6)] text-center">

        EMPLOYEE TASK ASSIGNER
      </h1>


      {/* Background Glow */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">

        {/* Amber Glow Circles */}
        <div className="absolute w-[500px] h-[500px] bg-amber-500/20 rounded-full blur-[120px] top-[-100px] left-[-100px]" />
        <div className="absolute w-[400px] h-[400px] bg-amber-700/20 rounded-full blur-[120px] bottom-[-100px] right-[-100px]" />

        {/* Glass Card */}
        <div className="relative w-[420px] bg-zinc-900/70 backdrop-blur-xl
                        border border-amber-500/40 rounded-3xl p-8 shadow-2xl">

          <h2 className="text-3xl font-bold text-amber-400 text-center mb-2">
            Welcome Back ✨
          </h2>

          <p className="text-gray-400 text-center mb-8 text-sm">
            Log in to manage your workflow efficiently
          </p>

          <input
            className="w-full mb-4 px-4 py-3 rounded-lg bg-black/80
                       border border-amber-700/40 focus:border-amber-400
                       transition outline-none"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="w-full mb-4 px-4 py-3 rounded-lg bg-black/80
                       border border-amber-700/40 focus:border-amber-400
                       transition outline-none"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <select
            className="w-full mb-6 px-4 py-3 rounded-lg bg-black/80
                       border border-amber-700/40 focus:border-amber-400
                       transition outline-none"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="employee">Employee</option>
            <option value="admin">Admin</option>
          </select>

          <button
            onClick={() => login(name, email, role)}
            className="w-full bg-gradient-to-r from-amber-500 to-amber-600
                       hover:from-amber-600 hover:to-amber-700
                       text-black font-semibold py-3 rounded-lg
                       transition duration-300 shadow-lg hover:shadow-amber-500/40"
          >
            Sign In 🚀
          </button>
        </div>
      </div>
    </>
  );
};

export default Login;
