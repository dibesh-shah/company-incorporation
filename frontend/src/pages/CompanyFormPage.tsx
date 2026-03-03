import { useState } from "react";
import StepOne from "../components/form/StepOne";
import StepTwo from "../components/form/StepTwo";
import { Link } from "react-router-dom";

const CompanyFormPage = () => {
  const [companyId, setCompanyId] = useState<number | null>(null);
  const [numberOfShareholders, setNumberOfShareholders] = useState<number>(0);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="flex justify-end mb-6">
        <Link
          to="/admin"
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl shadow transition"
        >
          Go to Admin Dashboard
        </Link>
      </div>
      {!companyId ? (
        <StepOne
          onSuccess={(id, shareholdersCount) => {
            setCompanyId(id);
            setNumberOfShareholders(shareholdersCount);
          }}
        />
      ) : (
        <StepTwo
          companyId={companyId}
          numberOfShareholders={numberOfShareholders}
        />
      )}
    </div>
  );
};

export default CompanyFormPage;
