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
  children: INode[];
}
