import React from "react";
import { Shield, DollarSign, Calendar } from "lucide-react";
import Header from "./Header";
import { useLocation, useNavigate } from "react-router-dom";

const PolicyComparison = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  
  const selectedPolicies = state.policies;

 
  const premiums = selectedPolicies.map((p) => p.Premium);
  const minPremium = Math.min(...premiums);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Feature
                  </th>
                  {selectedPolicies.map((p) => (
                    <th
                      key={p.id}
                      className="px-6 py-4 text-center text-sm font-semibold text-gray-900"
                    >
                      <div>
                        <div className="font-bold">{p.name}</div>
                        <div className="text-xs text-gray-600 font-normal">
                          {p.company}
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {/* Coverage Amount */}
                <tr>
                  <td className="px-6 py-4 font-medium text-gray-900 flex items-center space-x-2">
                    <Shield className="h-4 w-4 text-blue-600" />
                    <span>Coverage Amount</span>
                  </td>
                  {selectedPolicies.map((p) => (
                    <td
                      key={p.id}
                      className="px-6 py-4 text-center font-semibold text-gray-900"
                    >
                      {p.Coverage}
                    </td>
                  ))}
                </tr>

                {/* Monthly Premium */}
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900 flex items-center space-x-2">
                    <DollarSign className="h-4 w-4 text-green-600" />
                    <span>Monthly Premium</span>
                  </td>
                  {selectedPolicies.map((policy) => {
                    const isCheapest = policy.Premium === minPremium;
                    return (
                      <td
                        key={policy.id}
                        className={`px-6 py-4 text-center font-semibold ${
                          isCheapest ? "text-green-600 font-bold" : "text-gray-900"
                        }`}
                      >
                        {policy.Premium}
                      </td>
                    );
                  })}
                </tr>

                {/* Term Length */}
                <tr>
                  <td className="px-6 py-4 font-medium text-gray-900 flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-purple-600" />
                    <span>Term Length</span>
                  </td>
                  {selectedPolicies.map((p) => (
                    <td
                      key={p.id}
                      className="px-6 py-4 text-center font-semibold text-gray-900"
                    >
                      {p.Term}
                    </td>
                  ))}
                </tr>

                {/* Policy Type */}
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">
                    Policy Type
                  </td>
                  {selectedPolicies.map((p) => (
                    <td key={p.id} className="px-6 py-4 text-center">
                      <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full font-medium">
                        {p.type}
                      </span>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PolicyComparison;
