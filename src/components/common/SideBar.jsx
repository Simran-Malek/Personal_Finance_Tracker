import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Receipt,
  Wallet,
  ChartNoAxesCombined,
  Settings,
  PiggyBank
} from "lucide-react";

const SideBar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <PiggyBank size={30} />
        <h2>Finance Tracker</h2>
      </div>

      <ul className="sidebar-menu">
        <li>
          <NavLink to="/" end>
            <LayoutDashboard size={20} />
            Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink to="/expenses">
            <Receipt size={20} />
            Expenses
          </NavLink>
        </li>

        <li>
          <NavLink to="/income">
            <Wallet size={20} />
            Income
          </NavLink>
        </li>

        <li>
          <NavLink to="/budget">
            <PiggyBank size={20} />
            Budget
          </NavLink>
        </li>

        <li>
          <NavLink to="/reports">
            <ChartNoAxesCombined size={20} />
            Reports
          </NavLink>
        </li>

        <li>
          <NavLink to="/settings">
            <Settings size={20} />
            Settings
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default SideBar;