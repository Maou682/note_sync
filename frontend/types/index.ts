export type NoteCategory = "Work" | "School" | "Personal" | "Ideas";

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Note {
  id: string;
  userId: string;
  title: string;
  content: string;
  category?: NoteCategory;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}