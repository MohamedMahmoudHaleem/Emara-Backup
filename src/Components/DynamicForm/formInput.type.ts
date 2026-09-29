import { Breakpoint, GridSize } from "@mui/material";
import React from "react";

type ResponsiveStyleValue<T> =
  | T
  | Array<T | null>
  | { [key in Breakpoint]?: T | null };

interface BaseInput {
  label: string;
  name: string;
  placeholder?: string;
  size?: ResponsiveStyleValue<GridSize>;
  customInput?: React.ReactNode;
  required?: boolean;
}

export type IFormInput = (
  | {
      type: "text";
      rows?: number;
      options?: never;
      me?: never;
      multiple?: never;
      renderLabel?: never;
      service?: never;
      min?: never;
      setDeletedFiles?: never;
    }
  | {
      type: "select";
      options: { label: string; value: string | number }[];
      me?: never;
      rows?: never;
      multiple?: boolean;
      renderLabel?: never;
      service?: never;
      min?: never;
      setDeletedFiles?: never;
    }
  | {
      type: "users";
      me?: boolean;
      options?: never;
      rows?: never;
      multiple?: boolean;
      renderLabel?: never;
      service?: never;
      min?: never;
      setDeletedFiles?: never;
    }
  | {
      type: "asyncSelect";
      me?: never;
      options?: never;
      rows?: never;
      multiple?: never;
      service: (props: { page: number }) => Promise<any>;
      renderLabel?: (option: any) => string;
      min?: never;
      setDeletedFiles?: never;
    }
  | {
      type: "number";
      me?: never;
      options?: never;
      rows?: never;
      multiple?: never;
      service?: never;
      renderLabel?: never;
      setDeletedFiles?: never;
      min?: number;
    }
  | {
      type: "file";
      multiple?: boolean;
      setDeletedFiles?: () => void;
      rows?: never;
      options?: never;
      me?: never;
      renderLabel?: never;
      service?: never;
      min?: never;
    }
  | {
      type: "date";
      multiple?: never;
      setDeletedFiles?: never;
      rows?: never;
      options?: never;
      me?: never;
      renderLabel?: never;
      service?: never;
      min?: never;
    }
  | {
      type: "switch";
      multiple?: never;
      setDeletedFiles?: never;
      rows?: never;
      options?: never;
      me?: never;
      renderLabel?: never;
      service?: never;
      min?: never;
    }
) &
  BaseInput;
