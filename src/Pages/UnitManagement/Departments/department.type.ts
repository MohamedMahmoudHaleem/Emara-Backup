import { IRole } from "@/Pages/Authorization/Roles/types/role.type";
import { IAttachment } from "@/types/attachment.type";
import { IUser } from "@/types/user.type";

export interface IDepartment {
  department_id?: number;
  id: number;
  name: string;
  description: string;
  storage: number;
  used_storage: number;
  manager: IUser;
  employees_count: number;
  manager_role: IRole;
  general_manager: IUser;
  general_manager_role: IRole;
  employees: IUser[];
  employee_role: IRole;
  attachment: IAttachment | null;
  children?: IDepartment[];
  abilities?: {
    create: boolean;
    delete: boolean;
    view: boolean;
    update: boolean;
  };
}
