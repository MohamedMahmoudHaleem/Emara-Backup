import { type IDateTime } from "@/types/dateTime.type";

/** A static page as returned by the list and show endpoints. */
export type StaticPageListItem = {
  id: number;
  title: string;
  /** The page body, stored as rich text (HTML). */
  content: string;
  is_published: boolean;
  published_at: IDateTime;
  abilities: {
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

export type StaticPageCounts = {
  total: number;
  published: number;
  unpublished: number;
};

export type StaticPagesListApiResponse = {
  success: boolean;
  code: number;
  message: string;
  data: StaticPageListItem[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    path: string;
  };
  counts: StaticPageCounts;
  links?: Record<string, string | null>;
};

export type StaticPageAssetUploadApiResponse = {
  success: boolean;
  code: number;
  message: string;
  data: {
    url: string;
  };
};

export type StaticPageFormValues = {
  title: string;
  content: string;
  published_at: Date;
};

export type StaticPagePayload = {
  title: string;
  content: string;
  /** Formatted as `Y-m-d H:i:s`, the format the API expects. */
  published_at: string;
};
