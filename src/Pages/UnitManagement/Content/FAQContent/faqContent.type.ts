import { IDateTime } from "@/types/dateTime.type";

export interface IFAQContent {
  id: number;
  question: string;
  answer: string;
  published_at: IDateTime;
  is_published?: boolean;

  abilities?: {
    create: boolean;
    delete: boolean;
    view: boolean;
    update: boolean;
  };
}
