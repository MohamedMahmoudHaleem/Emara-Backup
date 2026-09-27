import { IUser } from "@/types/user.type";

export interface IWorkflow {
  id: number;
  title: string;
  description: string;
  is_active: boolean;
  steps: {
    assigned_employee: IUser;
    title: string;
    color: {
      value: "info" | "warning" | "danger" | "success" | "default";
      label: string;
    };
    assigned_to: { value: string; label: string }[];
  }[];
}
