export interface Task {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface CreateTaskPayload {
  title: string;
}
