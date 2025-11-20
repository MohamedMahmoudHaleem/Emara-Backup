export type IFilter =
  | {
      name: string;
      type?: "text" | "date" | "checkbox" | "rate" | "number";
      label: string;
      options?: never;
      children?: never;
    }
  | {
      name: string;
      type: "select";
      label: string;
      options: { label: string; value: string }[];
      children?: never;
    }
  | {
      name?: never;
      type?: "time-range" | "date-range" | "date-time-range";
      label: string;
      options?: never;
      children: IFilter[];
    };
