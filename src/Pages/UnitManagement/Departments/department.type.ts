import { IUser } from "@/types/user.type";

export interface IDepartment {
  id?: number;
  name: string;
  description: string;
  storage: number;
  used_storage: number;
  manager: IUser;
  employees_count: number;
}
