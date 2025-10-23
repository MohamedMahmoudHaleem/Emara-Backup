export interface IChat {
  id: number;
  title: string | null;
  name: string;
  created_at: string;
  deleted?: boolean;
  color: string;
  icon: string;
  desc: string;
  categories: any[];
  latest_output_message: {
    created_at: string;
    service: string;
    content: any;
    files?: any[];
    status: string;
    id: number;
  };
  messages: IMessage[];
  input_messages?: {
    files: any[];
  }[];
  role: {
    role: any;
  };
  user_id: number;
}

export interface IMessage {
  id: number;
  content: string;
  role: string;
  status: string;
  files: any[];
  input_role?: string;
}
