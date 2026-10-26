import { IAttachment } from "@/types/attachment.type";
import { IDateTime } from "@/types/dateTime.type";

export type TNodeType = "folder" | "file";

export type TNodeScope = "all" | "mine" | "shared";

export type TNodeSort =
  | "name"
  | "-name"
  | "created_at"
  | "-created_at"
  | "size_bytes"
  | "-size_bytes";

export interface INodeSize {
  bytes: number;
  kilobytes: number;
  megabytes: number;
  gigabytes: number;
  human: string;
}

export interface INodeOwner {
  id: number;
  name: string;
  avatar?: IAttachment & { name: string; mime_type: string };
}

export interface INode {
  id: number;
  parent_id: number | null;
  name: string;
  description: string | null;
  type: { value: TNodeType; label: string };
  extension: string | null;
  mime_type: string | null;
  size_bytes: number;
  size: INodeSize;
  department_id: number | null;
  department_name: string | null;
  owner: INodeOwner;
  created_at: IDateTime;
  updated_at: IDateTime;
  my_permission: { value: string; label: string };
  abilities?: {
    view: boolean;
    download: boolean;
    delete: boolean;
    update: boolean;
    share: boolean;
    add_children: boolean;
  };
  children?: INode[];
}

// the opened folders path, passed through the router state for the breadcrumbs
export type TFolderTrail = {
  id: number;
  name: string;
  department_id?: number | null;
}[];

export type TFolderPermission = "all" | "view" | "delete";

export const FOLDER_PERMISSIONS: { value: TFolderPermission; label: string }[] =
  [
    { value: "all", label: "الكل" },
    { value: "view", label: "عرض" },
    { value: "delete", label: "حذف" },
  ];

export interface IFolderParticipant {
  id: number;
  name: string;
  job_title: string | null;
  department_id: number | null;
  department_name: string | null;
  selected: boolean;
}

export type TFilePermission = "all" | "view" | "download" | "delete";

export const FILE_PERMISSIONS: { value: TFilePermission; label: string }[] = [
  { value: "all", label: "الكل" },
  { value: "view", label: "عرض" },
  { value: "download", label: "تحميل" },
  { value: "delete", label: "حذف" },
];

export interface INodePermission {
  id: number;
  user_id: number;
  user: INodeOwner;
  job_title: string | null;
  permission: { value: TFilePermission; label: string };
  created_by: INodeOwner;
  created_at: IDateTime;
}

export interface IFileDepartment {
  id: number;
  name: string;
  is_manager: boolean;
  storage: number;
  used_storage: number;
  free_storage: number;
}
