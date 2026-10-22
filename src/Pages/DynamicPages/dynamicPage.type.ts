import { type IDateTime } from "@/types/dateTime.type";

/** A published static page as returned by the employee endpoints. */
export type DynamicPageDetailsResponse = {
  id: number;
  title: string;
  /** The page body, authored in the manager rich text editor (HTML). */
  content: string;
  published_at: IDateTime;
};

/** The index endpoint also returns the abilities of the current employee. */
export type DynamicPageListItem = DynamicPageDetailsResponse & {
  abilities?: {
    view: boolean;
  };
};

export type DynamicPagesListApiResponse = {
  success: boolean;
  code: number;
  message: string;
  data: DynamicPageListItem[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    path: string;
  };
  links?: Record<string, string | null>;
};
