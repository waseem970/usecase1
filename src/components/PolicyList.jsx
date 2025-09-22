import React, { useState } from "react";
import { Shield, DollarSign, Calendar } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { agentPolicies, adminPolicies } from "../data";
import Header from "./Header";

const PolicyList = () => {
  const [selected, setSelected] = useState([]); 
  const navigate = useNavigate();
  const location = useLocation();

  //  get role from navigation state
  const { role } = location.state

  //  choose policies based on role
  const policies = role === "Admin" ? adminPolicies : agentPolicies;

  const handleCompareToggle = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id]
 
    );
  // console.log(id)
  };

  const handleCompare = () => {
    const selectedPolicies = policies.filter((p) => selected.includes(p.id));
    navigate("/compare", { state: { policies: selectedPolicies, role } });
   //console.log(selectedPolicies)
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Policy Cards */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            {role} - Available Life Insurance Policies
          </h2>
          <p className="text-gray-600">
            Select 2 or more policies to compare their features and pricing.
          </p>
        </div>

        {/* Map over role-based policies */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {policies.map((policy) => (
            <div
              key={policy.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {policy.name}
                    </h3>
                    <p className="text-sm text-gray-600">{policy.company}</p>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      checked={selected.includes(policy.id)}
                      onChange={() => handleCompareToggle(policy.id)}
                      className="w-5 h-5 text-blue-600 rounded"
                    />
                    <label className="ml-2 text-sm text-gray-700">Compare</label>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Shield className="h-4 w-4 text-blue-600" />
                      <span className="text-sm text-gray-600">Coverage</span>
                    </div>
                    <span className="font-semibold text-gray-900">
                      {policy.Coverage}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4 text-green-600" />
                      <span className="text-sm text-gray-600">Premium</span>
                    </div>
                    <span className="font-semibold text-gray-900">
                      {policy.Premium}/mo
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-purple-600" />
                      <span className="text-sm text-gray-600">Term</span>
                    </div>
                    <span className="font-semibold text-gray-900">
                      {policy.Term}
                    </span>
                  </div>

                  <div className="pt-2 border-t">
                    <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                      {policy.type}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Compare Now button */}
        {selected.length >= 2 && (
          <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2">
            <button
              onClick={handleCompare}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg flex items-center space-x-2"
            >
              <span>Compare Now ({selected.length} policies)</span>
            </button>
          </div>
        )}
      </main>
    </div>
  );
};


export default PolicyList;
