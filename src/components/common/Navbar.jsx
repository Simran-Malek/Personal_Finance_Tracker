import { Search, Bell, UserCircle, Sun, Moon } from "lucide-react";
import UseFinance from "../../hooks/UseFinance";

const Navbar = () => {

  const { theme, toggleTheme } = UseFinance();

  return (
    <div className="navbar">

      <div className="navbar-title">
        <h2>Personal Finance Tracker</h2>
      </div>

      <div className="navbar-right">

        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="Search..." />
        </div>

        {/* Theme Toggle Button */}
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          title="Toggle Theme"
        >
          {theme === "light" ? <Moon size={21} /> : <Sun size={21} />}
        </button>

        <Bell size={22} className="navbar-icon" />

        <div className="profile">
          <UserCircle size={28} />
          <span>My Account</span>
        </div>

      </div>

    </div>
  );
};

export default Navbar;