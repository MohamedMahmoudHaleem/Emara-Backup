import { IAttachment } from "@/types/attachment.type";
import { IDateTime } from "@/types/dateTime.type";

export interface IGuideline {
  id: number;
  title: string;
  description?: string;
  is_published: boolean;
  published_at: IDateTime;
  file?: IAttachment;

  abilities?: {
    view: boolean;
    update: boolean;
    delete: boolean;
  };
}
