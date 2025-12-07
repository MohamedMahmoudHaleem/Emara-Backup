import { IAttachment } from "@/types/attachment.type";

export interface IEmirateModel {
  id: number;
  title: string;
  description: string;
  department: { id: string; name: string };
  downloads_count: number;
  is_most_used: boolean;
  attachment: IAttachment;
  updated_at: { human: string };
}
