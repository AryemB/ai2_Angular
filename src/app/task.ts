export interface Task {
  id?: string | number;
  title?: string;
  deadline?: string | Date;
  completed?: boolean;
  archived?: boolean;
}