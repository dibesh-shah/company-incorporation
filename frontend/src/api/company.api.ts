import type { Company, CompanyWithShareholder, Shareholder } from "../types/company.types";
import { makeHttpRequest } from "./makeHttpRequest";

// Create company
export const createCompany = (data: Company) =>
  makeHttpRequest<Company>("/companies", {
    method: "POST",
    body: JSON.stringify(data),
  });

// Create shareholder
export const createShareholder = (
  companyId: number,
  data: Shareholder[],
) =>
  makeHttpRequest(`/companies/${companyId}/shareholders`, {
    method: "POST",
    body: JSON.stringify(data),
  });

// Get all companies
export const getCompanies = () =>
  makeHttpRequest<CompanyWithShareholder[]>("/companies");

// Get single company with shareholders
export const getCompanyById = (id: number) =>
  makeHttpRequest<CompanyWithShareholder>(`/companies/${id}`);
