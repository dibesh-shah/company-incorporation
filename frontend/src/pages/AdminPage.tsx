import { useEffect, useState } from "react";
import { getCompanies } from "../api/company.api";
import type { CompanyWithShareholder } from "../types/company.types";

const AdminPage = () => {
  const [companies, setCompanies] = useState<CompanyWithShareholder[]>([]);

  useEffect(() => {
    getCompanies().then(setCompanies);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Page Title */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Company Administration
          </h1>
          <p className="text-gray-500 mt-1">
            Manage registered companies and shareholders
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {companies.map((company) => (
            <div
              key={company.id}
              className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
            >
              {/* Header Section */}
              <div className="bg-linear-to-r from-green-600 to-emerald-600 p-5">
                <h2 className="text-xl font-bold text-white">
                  {company.name}
                </h2>
                <p className="text-green-100 text-sm mt-1">
                  Company ID: {company.id}
                </p>
              </div>

              {/* Body */}
              <div className="p-5 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">
                    Total Capital
                  </span>
                  <span className="font-bold text-gray-800">
                    {company.total_capital}
                  </span>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">
                    Shareholders
                  </h3>

                  {company.shareholders && company.shareholders.length > 0 ? (
                    <ul className="space-y-2">
                      {company.shareholders.map((s) => (
                        <li
                          key={s.id}
                          className="text-sm bg-gray-50 p-2 rounded-lg border border-gray-100 hover:bg-gray-100 transition"
                        >
                          <span className="font-medium">
                            {s.first_name} {s.last_name}
                          </span>
                          <span className="text-gray-500">
                            {" "}
                            — {s.nationality}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-gray-400">
                      No shareholders registered
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;