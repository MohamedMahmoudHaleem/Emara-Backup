import { IAttachment } from "@/types/attachment.type";
import { IDateTime } from "@/types/dateTime.type";

export interface INewsContent {
  id: number;
  title: string;
  content: string;
  published_at: IDateTime;
  unpublished_at: IDateTime;
  featured_image: IAttachment;

  abilities?: {
    create: boolean;
    delete: boolean;
    view: boolean;
    update: boolean;
  };
}
