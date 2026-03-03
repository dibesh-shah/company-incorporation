export interface Company {
  id?: number;
  name: string;
  number_of_shareholders: number;
  total_capital: number;
  status: 'DRAFT' | 'COMPLETED';
}

export interface Shareholder {
  first_name: string;
  last_name: string;
  nationality: string;
}