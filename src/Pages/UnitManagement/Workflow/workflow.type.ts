import { IUser } from "@/types/user.type";

export interface IWorkflowStep {
  id: number;
  title: string;
  order: number;
  assigned_to: { value: string; label: string }[];
  assigned_employee: IUser | null;
  status: {
    name: string;
    color: { value: "info" | "warning"; label: string };
  };
}

export interface IWorkflow {
  id: number;
  title: string;
  description: string;
  is_active: boolean;
  steps: IWorkflowStep[];
  abilities: {
    view: boolean;
    update: boolean;
    delete: boolean;
  };
}
