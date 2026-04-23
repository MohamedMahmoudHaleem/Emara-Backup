import { IActions } from "@/types/actions.type";
import { IAttachment } from "@/types/attachment.type";
import { IUser } from "@/types/user.type";

export interface ITask {
  id: number;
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
  attachments: IAttachment[];
  actions: IActions;
  subtasks: any;
}

export type Status = "todo" | "in_progress" | "done";

export interface ITasks {
  [status: string]: ITask[];
}

export interface ITaskForm {
  id?: string;
  title: string;
  description?: string;
  status: string;
  completion_percentage: number;
  deadline: Date;
  reviewer_id: number;
  assigned_to_id: number;
  attachments?: File[] | null;
  deleted_attachment_ids?: number[] | null;
}

export interface ISubTaskForm {
  id?: string;
  title: string;
  description?: string;
  status: string;
  completion_percentage: number;
  deadline: Date;
  reviewer_id: number;
  assigned_to_id: number;
  attachments?: File[] | null;
  deleted_attachment_ids?: number[] | null;
}
