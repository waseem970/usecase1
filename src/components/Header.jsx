import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { role } = location.state

  const handleLogout = () => {
  
    navigate("/");
  };

  const handleBack = () => {
    navigate("/policies", { state: { role } });
  };

  // check current route
  const isPolicyListPage = location.pathname === "/policies";
  const isComparisonPage = location.pathname === "/compare";

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Policy Comparison</h1>
            <p className="text-gray-600">
              Logged in as: <span className="font-semibold">{role}</span>
            </p>
          </div>

          {isPolicyListPage && (
            <button
              onClick={handleLogout}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Logout
            </button>
          )}

          {isComparisonPage && (
            <button
              onClick={handleBack}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              ← Back
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
