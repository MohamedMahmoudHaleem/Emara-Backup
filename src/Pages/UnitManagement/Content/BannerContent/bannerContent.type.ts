import { IAttachment } from "@/types/attachment.type";
import { IDateTime } from "@/types/dateTime.type";

export interface IBanner {
  id: number;
  title: string;
  description: string;
  is_published: boolean;
  published_at: IDateTime;
  // Included in the show response only
  image?: IAttachment;

  abilities?: {
    view: boolean;
    update: boolean;
    delete: boolean;
  };
}
