export type StaticPageDate = {
  timestamp: number;
  string: string;
  human: string;
  date: string;
  time: string;
};

/** A static page as returned by the list endpoint. */
export type StaticPageListItem = {
  id: number;
  title: string;
  /** The page body, stored as rich text (HTML). */
  content: string;
  is_published: boolean;
  published_at?: StaticPageDate;
  created_at?: StaticPageDate;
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
};

export type StaticPagePayload = {
  title: string;
  content: string;
  is_published: boolean;
};
