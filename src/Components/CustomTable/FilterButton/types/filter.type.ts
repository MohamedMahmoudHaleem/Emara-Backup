export type IFilter =
  | {
      name: string;
      type?: "text" | "date" | "checkbox" | "rate" | "number";
      label: string;
      options?: never;
    }
  | {
      name: string;
      type: "select";
      label: string;
      options: { label: string; value: string }[];
    };
