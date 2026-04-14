import { api } from "@/lib/api";

export interface Student {
  id?: number | null;
  nome: string;
  idade: string | number;
  serie: string | number;
  notaMedia: string | number;
  endereco: string;
  nomePai: string;
  nomeMae: string;
  dataNascimento: string;
}

export const getStudents = () => api.get<Student[]>("/students");

export const createStudent = (data: Student) => api.post("/students", data);

export const updateStudent = (id: number, data: Student) =>
  api.put(`/students/${id}`, data);

export const deleteStudent = (id: number) => api.delete(`/students/${id}`);

export const getStudentById = (id: number) =>
  api.get<Student>(`/students/${id}`);