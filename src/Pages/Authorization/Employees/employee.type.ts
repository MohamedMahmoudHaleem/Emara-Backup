export interface IEmployee {
  id: number;
  name: string;
  email: string;
  role: { id: number; name: string };
}

export interface IEmployeeForm {
  role_id: number;
}
