import { IActions } from "@/types/actions.type";
import { IDateTime } from "@/types/dateTime.type";

export type TNoteRequest = {
  id: number;
  title: string;
  description: string;
  type: {
    value: string;
    label: string;
  };
  is_pinned: boolean;
  is_favorite: boolean;
  created_at: IDateTime;
  actions: IActions;
};
export type INotesForm = {
  title: string;
  type: string;
  description: string;
  is_pinned: boolean;
  is_favorite: boolean;
};
