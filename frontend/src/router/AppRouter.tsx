import { BrowserRouter, Routes, Route } from "react-router-dom";
import CompanyFormPage from "../pages/CompanyFormPage";
import AdminPage from "../pages/AdminPage";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CompanyFormPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </BrowserRouter>
  );
}