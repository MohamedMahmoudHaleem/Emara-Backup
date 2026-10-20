import { IAttachment } from "@/types/attachment.type";
import { IDateTime } from "@/types/dateTime.type";

// TODO: Adjust the fields once the backend docs are delivered
export interface IBanner {
  id: number;
  title: string;
  url: string | null;
  image: IAttachment;
  starts_at: IDateTime;
  ends_at: IDateTime | null;
  is_active: boolean;

  abilities?: {
    create: boolean;
    delete: boolean;
    view: boolean;
    update: boolean;
  };
}
