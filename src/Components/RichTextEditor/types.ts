import { SxProps } from "@mui/material";
import type { Content } from "@tiptap/react";

export type RichTextImageUploadResult = {
  /** The url of the uploaded image, used as the `src` of the inserted node. */
  url: string;
  /** Id of the uploaded file, used to delete it when the image is removed. */
  id?: string | number;
};

export type RichTextEditorProps = {
  value?: string;
  initialContent?: Content;
  onChange?: (value: string) => void;
  minHeight?: number;
  editable?: boolean;
  placeholderText?: string;
  /** Hide the formatting toolbar, e.g. when the editor is read-only. */
  showToolbar?: boolean;
  /** Enables the image tool: uploads the file and returns its url + id. */
  onImageUpload?: (file: File) => Promise<RichTextImageUploadResult>;
  /** Called with the file id of every image removed from the editor. */
  onImageDelete?: (fileId: string | number) => void | Promise<void>;
  boxSx?: SxProps;
  padding?: string | number;
};
