interface IOfferingDepartment {
  id: number;
  department_id: number | null;
  name: string;
  description: string;
  storage: number;
  used_storage: number;
}

export interface IOffering {
  id: number;
  title: string;
  workflow?: {
    id: number;
    title: string;
    description?: string;
    is_active?: boolean;
  } | null;
  form?: {
    id: number;
    title: string;
    description: string;
    is_published: boolean;
  } | null;
  department?: IOfferingDepartment | null;
  allowed_departments?: IOfferingDepartment[];
  priority: { value: string; label: string };
  expected_duration: number;
  is_active: boolean;
  created_at: {
    timestamp: number;
    string: string;
    human: string;
    date: string;
    time: string;
  };
  abilities: {
    view: boolean;
    update: boolean;
    delete: boolean;
  };
}
