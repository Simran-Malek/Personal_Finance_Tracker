import { BrowserRouter, Routes, Route } from "react-router-dom";

import SideBar from "./components/common/SideBar";
import Navbar from "./components/common/Navbar";

import DashBoard from "./pages/DashBoard";
import Expenses from "./pages/Expenses";
import Income from "./pages/Income";
import Budget from "./pages/Budget";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <BrowserRouter>

      <div className="app-layout">

        <SideBar />

        <div className="main-content">

          <Navbar />

          <div className="page-content">
            <Routes>
              <Route path="/" element={<DashBoard />} />
              <Route path="/expenses" element={<Expenses />} />
              <Route path="/income" element={<Income />} />
              <Route path="/budget" element={<Budget />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>

        </div>

      </div>

      <ToastContainer position="top-right" autoClose={2000} />

    </BrowserRouter>
  );
}

export default App;