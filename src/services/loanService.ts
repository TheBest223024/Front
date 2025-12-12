import api from "./api";
import type { CreateLoanDto, LoanDto } from "../types";

export const loanService = {
  getAll: async (): Promise<LoanDto[]> => {
    const response = await api.get<LoanDto[]>("/Loans");
    return response.data;
  },

  getById: async (id: number): Promise<LoanDto> => {
    const response = await api.get<LoanDto>(`/Loans/${id}`);
    return response.data;
  },

  create: async (loanData: CreateLoanDto): Promise<LoanDto> => {
    const response = await api.post<LoanDto>("/Loans", loanData);
    return response.data;
  },

  returnLoan: async (id: number): Promise<string> => {
    const response = await api.put<string>(`/Loans/return/${id}`);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/Loans/${id}`);
  },
};

export default loanService;