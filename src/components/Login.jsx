import React from "react";
import { Shield, Users, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

 
  const handleLogin = (role) => {
    navigate("/policies", { state: { role } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <Shield className="mx-auto h-16 w-16 text-blue-600 mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Insurance Portal
          </h1>
          <p className="text-gray-600">Select your role to continue</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => handleLogin("Agent")}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-xl flex items-center justify-center space-x-3"
          >
            <Users className="h-5 w-5" />
            <span>Login as Agent</span>
          </button>

          <button
            onClick={() => handleLogin("Admin")}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 px-6 rounded-xl flex items-center justify-center space-x-3"
          >
            <Lock className="h-5 w-5" />
            <span>Login as Admin</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
