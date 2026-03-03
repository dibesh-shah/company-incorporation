import { useEffect, useState } from "react";
import { createCompany, getCompanyById } from "../../api/company.api";

interface Props {
  onSuccess: (companyId: number, shareholdersCount: number) => void;
}

const StepOne = ({ onSuccess }: Props) => {
  const [companyId, setCompanyId] = useState<number | null>(null);

  const [name, setName] = useState("");
  const [numberOfShareholders, setNumberOfShareholders] = useState("");
  const [totalCapital, setTotalCapital] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const savedId = localStorage.getItem("companyId");

    if (savedId) {
      const id = Number(savedId);
      setCompanyId(id);

      getCompanyById(id)
        .then((company) => {
          setName(company.name);
          setNumberOfShareholders(company.number_of_shareholders.toString());
          setTotalCapital(company.total_capital.toString());
        })
        .catch(() => {
          localStorage.removeItem("companyId");
        });
    }
  }, []);

  const validate = () => {
    if (!name.trim()) return "Company name is required";
    if (!numberOfShareholders || Number(numberOfShareholders) <= 0)
      return "Shareholders must be greater than 0";
    if (!totalCapital || Number(totalCapital) <= 0)
      return "Total capital must be greater than 0";
    return "";
  };

  const handleSubmit = async () => {
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const company = await createCompany({
        name,
        number_of_shareholders: Number(numberOfShareholders),
        total_capital: Number(totalCapital),
      });

      if (!company.id) {
        throw new Error("Invalid response from server: Company ID missing");
      }

      localStorage.setItem("companyId", company.id.toString());

      onSuccess(company.id, company.number_of_shareholders);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleContinue = () => {
    if (!companyId) return;

    onSuccess(companyId, Number(numberOfShareholders));
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-xl">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">
          Company Incorporation
        </h2>
        <p className="text-slate-500 mb-8">
          Enter company information to begin registration.
        </p>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1">
              Company Name
            </label>
            <input
              className="w-full border border-slate-300 rounded-lg px-3 py-2 
              focus:ring-2 focus:ring-slate-900 outline-none"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. TechNova Pvt Ltd"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Number of Shareholders
            </label>
            <input
              type="number"
              className="w-full border border-slate-300 rounded-lg px-3 py-2 
              focus:ring-2 focus:ring-slate-900 outline-none"
              value={numberOfShareholders}
              onChange={(e) => setNumberOfShareholders(e.target.value)}
              placeholder="Enter number"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Total Capital Invested
            </label>
            <input
              type="number"
              className="w-full border border-slate-300 rounded-lg px-3 py-2 
              focus:ring-2 focus:ring-slate-900 outline-none"
              value={totalCapital}
              onChange={(e) => setTotalCapital(e.target.value)}
              placeholder="Enter amount"
            />
          </div>
        </div>

        {error && <div className="mt-4 text-red-600 text-sm">{error}</div>}

        <div className="mt-8 flex justify-between">
          {companyId ? (
            <button
              onClick={handleContinue}
              className="px-6 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition"
            >
              Continue to Shareholders →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="px-6 py-2 rounded-lg bg-slate-900 text-white 
              hover:bg-slate-700 transition disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save & Continue"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default StepOne;
