// src/services/bookService.ts
import api from "./api";
import type { BookDto, CreateBookDto } from "../types";

export const bookService = {
  getAll: async (): Promise<BookDto[]> => {
    const response = await api.get<BookDto[]>("/Books");
    return response.data;
  },

  getById: async (id: number): Promise<BookDto> => {
    const response = await api.get<BookDto>(`/Books/${id}`);
    return response.data;
  },

  create: async (bookData: CreateBookDto): Promise<BookDto> => {
    const response = await api.post<BookDto>("/Books", bookData);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/Books/${id}`);
  },
};

export default bookService;