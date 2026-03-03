export interface Company {
  id?: number;
  name: string;
  number_of_shareholders: number;
  total_capital: number;
}

export interface Shareholder {
  id?: number;
  companyId?: number;
  first_name: string;
  last_name: string;
  nationality: string;
}

export interface CompanyWithShareholder extends Company {
  shareholders: Shareholder[];
}