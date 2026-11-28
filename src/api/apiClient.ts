import axios, { type AxiosInstance } from "axios";
import config from "../regionConfig";
import type {
  Account,
  BillPayResult,
  CustomerRecord,
  CustomerRegistration,
  CustomerUpdate,
  LoanResponse,
  Payee,
  Position,
  PositionHistoryPoint,
  Transaction,
} from "./types";

export class ApiClient {
  private readonly client: AxiosInstance;

  constructor(baseUrl = config.apiBaseUrl) {
    this.client = axios.create({
      baseURL: baseUrl,
      headers: { Accept: "application/json" },
    });
  }

  login(username: string, password: string) {
    return this.client.get<CustomerRecord>(
      `/login/${encodeURIComponent(username)}/${encodeURIComponent(password)}`,
    );
  }

  getAccount(accountId: string) {
    return this.client.get<Account>(`/accounts/${encodeURIComponent(accountId)}`);
  }

  getCustomerAccounts(customerId: string) {
    return this.client.get<Account[]>(
      `/customers/${encodeURIComponent(customerId)}/accounts`,
    );
  }

  getAccountTransactions(accountId: string) {
    return this.client.get<Transaction[]>(
      `/accounts/${encodeURIComponent(accountId)}/transactions`,
    );
  }

  getTransactionsByAmount(accountId: string, amount: number) {
    return this.client.get<Transaction[]>(
      `/accounts/${encodeURIComponent(accountId)}/transactions/amount/${encodeURIComponent(String(amount))}`,
    );
  }

  getTransactionsByMonthAndType(accountId: string, month: string, type: string) {
    return this.client.get<Transaction[]>(
      `/accounts/${encodeURIComponent(accountId)}/transactions/month/${encodeURIComponent(month)}/type/${encodeURIComponent(type)}`,
    );
  }

  getTransactionsByDateRange(accountId: string, fromDate: string, toDate: string) {
    return this.client.get<Transaction[]>(
      `/accounts/${encodeURIComponent(accountId)}/transactions/fromDate/${encodeURIComponent(fromDate)}/toDate/${encodeURIComponent(toDate)}`,
    );
  }

  getAccountTransactionsOnDate(accountId: string, onDate: string) {
    return this.client.get<Transaction[]>(
      `/accounts/${encodeURIComponent(accountId)}/transactions/onDate/${encodeURIComponent(onDate)}`,
    );
  }

  getTransaction(transactionId: string) {
    return this.client.get<Transaction>(
      `/transactions/${encodeURIComponent(transactionId)}`,
    );
  }

  getCustomerPositions(customerId: string) {
    return this.client.get<Position[]>(
      `/customers/${encodeURIComponent(customerId)}/positions`,
    );
  }

  getPosition(positionId: string) {
    return this.client.get<Position>(
      `/positions/${encodeURIComponent(positionId)}`,
    );
  }

  getPositionHistory(positionId: string, startDate: string, endDate: string) {
    return this.client.get<PositionHistoryPoint[]>(
      `/positions/${encodeURIComponent(positionId)}/${encodeURIComponent(startDate)}/${encodeURIComponent(endDate)}`,
    );
  }

  createAccount(customerId: string, accountType: number, fromAccountId: string) {
    return this.client.post<Account>("/createAccount", null, {
      params: {
        customerId,
        newAccountType: accountType,
        fromAccountId,
      },
    });
  }

  deposit(accountId: string, amount: number) {
    return this.client.post<string>("/deposit", null, {
      params: { accountId, amount },
    });
  }

  transfer(fromAccountId: string, toAccountId: string, amount: number) {
    return this.client.post<string>("/transfer", null, {
      params: { fromAccountId, toAccountId, amount },
    });
  }

  withdraw(accountId: string, amount: number) {
    return this.client.post<string>("/withdraw", null, {
      params: { accountId, amount },
    });
  }

  buyPosition(
    customerId: string,
    accountId: string,
    name: string,
    symbol: string,
    shares: number,
    pricePerShare: number,
  ) {
    return this.client.post<Position[]>(
      `/customers/${encodeURIComponent(customerId)}/buyPosition`,
      null,
      { params: { accountId, name, symbol, shares, pricePerShare } },
    );
  }

  sellPosition(
    customerId: string,
    accountId: string,
    positionId: string,
    shares: number,
    pricePerShare: number,
  ) {
    return this.client.post<Position[]>(
      `/customers/${encodeURIComponent(customerId)}/sellPosition`,
      null,
      { params: { accountId, positionId, shares, pricePerShare } },
    );
  }

  billPay(accountId: string, amount: number, payee: Payee) {
    return this.client.post<BillPayResult>("/billpay", payee, {
      params: { accountId, amount },
    });
  }

  requestLoan(
    customerId: string,
    amount: number,
    downPayment: number,
    fromAccountId: string,
  ) {
    return this.client.post<LoanResponse>("/requestLoan", null, {
      params: { customerId, amount, downPayment, fromAccountId },
    });
  }

  getCustomer(customerId: string) {
    return this.client.get<CustomerRecord>(`/customers/${encodeURIComponent(customerId)}`);
  }

  updateCustomer(customerId: string, customer: CustomerUpdate) {
    return this.client.post<string>(
      `/customers/update/${encodeURIComponent(customerId)}`,
      null,
      { params: customer },
    );
  }

  createCustomer(data: CustomerRegistration) {
    return this.client.post<CustomerRecord>("/customers", data);
  }

  async deleteCustomer(customerId: string): Promise<void> {
    await this.client.delete(`/customers/${encodeURIComponent(customerId)}`);
  }
}
