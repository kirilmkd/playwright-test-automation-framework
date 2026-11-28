export interface Account {
  id: string | number;
  customerId: string | number;
  type: string;
  balance: number;
}

export interface Transaction {
  id?: string | number;
  accountId?: string | number;
  type?: "Credit" | "Debit";
  date?: string | number;
  amount?: number;
  description?: string;
}

export interface Position {
  positionId?: string | number;
  customerId?: string | number;
  name?: string;
  symbol?: string;
  shares?: number;
  purchasePrice?: number;
}

export interface PositionHistoryPoint {
  symbol?: string;
  date?: string | number;
  closingPrice?: number;
}

export interface Payee {
  name: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  phoneNumber: string;
  accountNumber: number;
}

export interface BillPayResult {
  payeeName?: string;
  amount?: number;
  accountId?: string | number;
}

export interface LoanResponse {
  loanProviderName: string;
  responseDate?: string;
  approved?: boolean;
  message?: string;
  accountId?: string | number;
}

export interface CustomerRegistration {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phoneNumber: string;
  ssn: string;
  username: string;
  password: string;
}

export interface CustomerUpdate {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phoneNumber: string;
  ssn: string;
  username: string;
  password: string;
}

export interface CustomerRecord {
  id?: string | number;
  customerId?: string | number;
  firstName?: string;
  lastName?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zipCode?: string;
  };
  phoneNumber?: string;
  ssn?: string;
  username?: string;
  userName?: string;
  password?: string;
  customer?: CustomerRecord;
}
