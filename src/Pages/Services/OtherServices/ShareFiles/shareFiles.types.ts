export type ShareFileAttachment = {
  id: number
  file_name: string
  name: string
  extension: string
  mime_type: string
  url: string
}

export type ShareFileSize = {
  bytes: number
  kilobytes: number
  megabytes: number
  gigabytes: number
  human: string
}

export type ShareFileCreatedAt = {
  timestamp: number
  string: string
  human: string
  date: string
  time: string
}

export type ShareFileUser = {
  id: number
  name: string
  avatar?: {
    id: number
    file_name: string
    name: string
    extension: string
    mime_type: string
    url: string
  }
}

export type ShareFileActions = {
  is_deletable: boolean
  is_favoritable: boolean
  is_unfavoritable: boolean
}

export type ShareFile = {
  id: number
  title: string
  description: string
  attachment: ShareFileAttachment
  size: ShareFileSize
  is_favorite: boolean
  created_at: ShareFileCreatedAt
  user: ShareFileUser
  actions: ShareFileActions
}

export type ShareFilesCounts = {
  total: number
  favorite: number
  deleted: number
  latest: number
}

export type ShareFilesResponse = {
  success: boolean;
  code: number;
  message: string;
  data: { counts: ShareFilesCounts; entries: ShareFile[] };
  links: {
    first: string;
    last: string;
    prev: string | null;
    next: string | null;
  };
  meta: {
    current_page: number;
    from: number;
    last_page: number;
    links: Array<{
      url: string | null;
      label: string;
      page: number | null;
      active: boolean;
    }>;
    path: string;
    per_page: number;
    to: number;
    total: number;
  };
};

export type ShareFileFormValues = {
  title: string
  description: string
  attachment: File | null
  is_favorite: boolean
}

