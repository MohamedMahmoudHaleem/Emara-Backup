import { IDateTime } from "@/types/dateTime.type";

export interface ITextMessage {
  title: string;
  sender_name: string;
  created_at: IDateTime;
  body: string;
}
