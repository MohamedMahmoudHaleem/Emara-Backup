import { IUser } from "@/types/user.type";

export interface IWorkflow {
  title: string;
  color: string;
  owner: IUser;
}
