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
}

export type IFormInput = (
  | {
      type: "text" | "date";
      rows?: number;
      options?: never;
      me?: never;
    }
  | {
      type: "select";
      options: { label: string; value: string }[];
      me?: never;
      rows?: never;
    }
  | {
      type: "user";
      me?: boolean;
      options?: never;
      rows?: never;
    }
) &
  BaseInput;
