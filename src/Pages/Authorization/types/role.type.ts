export interface IRole {
  id: number;
  name: string;
  permissions?: { id: number; name: string }[];
  abilities: Record<string, boolean>;
}

export interface IRoleForm {
  name: string;
  permissions: number[];
}
