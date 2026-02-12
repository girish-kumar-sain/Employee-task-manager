import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = ({ title }) => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="w-full flex justify-between items-center px-8 py-4 border-b border-amber-500/40 bg-black">
      {/* LEFT: TITLE */}
      <h1 className="text-xl font-bold text-amber-400">
        {title}
      </h1>

      {/* RIGHT: USER + LOGOUT */}
      {user && (
        <div className="flex items-center gap-6">
          <span className="text-sm text-gray-300">
            Hi, <span className="text-amber-300 font-medium">{user.name}</span>
          </span>

          <button
            onClick={logout}
            className="px-4 py-1.5 border border-amber-500/60 rounded
                       text-sm hover:bg-amber-500 hover:text-black transition"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
