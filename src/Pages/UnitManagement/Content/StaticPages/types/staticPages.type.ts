import { type IDateTime } from "@/types/dateTime.type";

/** A static page as returned by the list endpoint. */
export type StaticPageListItem = {
  id: number;
  title: string;
  /** The page body, stored as rich text (HTML). */
  content: string;
  is_published: boolean;
  published_at?: IDateTime;
  created_at?: IDateTime;
  abilities?: {
    view: boolean;
    update: boolean;
    delete: boolean;
  };
};

export type StaticPageDetailsResponse = StaticPageListItem;

export type StaticPageDetailsApiResponse = {
  success: boolean;
  code: number;
  message: string;
  data: StaticPageDetailsResponse;
};

export type StaticPageFormValues = {
  title: string;
  content: string;
  is_published: boolean;
  published_at: Date;
};

export type StaticPagePayload = {
  title: string;
  content: string;
  is_published: boolean;
  /** Formatted as `Y-m-d H:i:s`, the format the API expects. */
  published_at: string;
};
