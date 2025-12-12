// src/types/index.ts

// ===== BOOKS =====
export interface BookDto {
  id: number;
  title: string;
  author: string;
  isbn: string;
  stock: number;
}

export interface CreateBookDto {
  title: string;
  author: string;
  isbn: string;
  stock: number;
}

// ===== LOANS =====
export interface LoanDto {
  id: number;
  bookTitle: string;
  studentName: string;
  loanDate: string; // viene como string ISO desde la API
  status: string;
}

export interface CreateLoanDto {
  bookId: number;
  studentName: string;
}