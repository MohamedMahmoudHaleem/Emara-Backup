export type Status = 'backlog' | 'in progress' | 'done';

export type Task = {
  id: string;
  title: string;
  description: string;
  status: Status;
  label?: string;
};

export type BoardSections = {
  [name: string]: Task[];
};
