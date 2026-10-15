export interface IEmployeeRole {
  id: number;
  name: string;
}

export interface IEmployee {
  id: number;
  name: string;
  email: string;
  roles: IEmployeeRole[];
  abilities: { update: boolean };
}

export interface IEmployeeForm {
  role_id: number;
}

type TDate = {
  timestamp: number;
  string: string;
  human: string;
  date: string;
  time: string;
};

export interface ITemporaryRole {
  id: number;
  started_at: TDate;
  ended_at: TDate;
  role: IEmployeeRole;
  abilities: { update: boolean; delete: boolean };
}

export interface ITemporaryRoleForm {
  role_id: number;
  started_at: Date;
  ended_at: Date;
}
