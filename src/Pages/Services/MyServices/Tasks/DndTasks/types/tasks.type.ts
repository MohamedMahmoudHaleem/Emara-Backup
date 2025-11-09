import { IUser } from "@/types/user.type";

export interface ITask {
  id: string;
  title: string;
  description: string;
  status: { value: Status; label: string };
  completion_percentage: number;
  deadline: {
    timestamp: number;
    string: string;
    human: string;
  };
  reviewer: IUser;
  assigned_to: IUser;
}

export type Status = "todo" | "in_progress" | "done";

export interface ITasks {
  [status: string]: ITask[];
}
