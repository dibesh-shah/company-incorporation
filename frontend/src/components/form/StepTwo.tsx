import { useState } from "react";
import { createShareholder } from "../../api/company.api";

interface ShareholderForm {
  firstName: string;
  lastName: string;
  nationality: string;
}

interface Props {
  companyId: number;
  numberOfShareholders: number;
}

const StepTwo = ({ companyId, numberOfShareholders }: Props) => {
  const [loading, setLoading] = useState(false);

  const [shareholders, setShareholders] = useState<ShareholderForm[]>(
    Array.from({ length: numberOfShareholders }, () => ({
      firstName: "",
      lastName: "",
      nationality: "",
    })),
  );

  const handleChange = (
    index: number,
    field: keyof ShareholderForm,
    value: string,
  ) => {
    const updated = [...shareholders];
    updated[index] = {
      ...updated[index],
      [field]: value,
    };
    setShareholders(updated);
  };

  const formatShareholders = () => {
    return shareholders.map((s) => ({
      first_name: s.firstName,
      last_name: s.lastName,
      nationality: s.nationality,
    }));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const payload = formatShareholders();

      await createShareholder(companyId, payload);

      alert("Company fully registered!");
    } catch (error) {
      console.error(error);
      alert("Error submitting shareholders");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
      <div className="bg-linear-to-r from-green-600 to-emerald-600 p-6">
        <h2 className="text-2xl font-bold text-white">
          Step 2: Shareholder Information
        </h2>
        <p className="text-green-100 mt-1 text-sm">
          Enter details for {numberOfShareholders} shareholder(s)
        </p>
      </div>

      <div className="p-6 space-y-6">
        {shareholders.map((s, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-xl p-5 space-y-4 hover:shadow-md transition-shadow"
          >
            <div className="font-semibold text-gray-700">
              Shareholder #{index + 1}
            </div>

            <input
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-500 outline-none"
              placeholder="First Name"
              value={s.firstName}
              onChange={(e) =>
                handleChange(index, "firstName", e.target.value)
              }
            />

            <input
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-500 outline-none"
              placeholder="Last Name"
              value={s.lastName}
              onChange={(e) =>
                handleChange(index, "lastName", e.target.value)
              }
            />

            <input
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-500 outline-none"
              placeholder="Nationality"
              value={s.nationality}
              onChange={(e) =>
                handleChange(index, "nationality", e.target.value)
              }
            />
          </div>
        ))}

        <button
          disabled={loading}
          onClick={handleSubmit}
          className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 transition text-white font-semibold py-3 rounded-xl shadow-md"
        >
          {loading ? "Submitting..." : "Submit Shareholders"}
        </button>
      </div>
    </div>
  );
};

export default StepTwo;