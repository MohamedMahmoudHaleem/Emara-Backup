import { FetchResponse } from "@/Components/AsyncAutoComplete";

export type IFilter =
  | {
      name: string;
      type?: "text" | "date" | "checkbox" | "rate" | "number";
      label: string;
      options?: never;
      children?: IFilter[];
      service?: never;
      getOptionLabel?: never;
      getOptionKey?: never;
    }
  | {
      name: string;
      type: "select";
      label: string;
      options: { label: string; value: string }[];
      children?: never;
      service?: never;
      getOptionLabel?: never;
      getOptionKey?: never;
    }
  | {
      name?: never;
      type?: "time-range" | "date-range" | "date-time-range";
      label: string;
      options?: never;
      children: IFilter[];
      service?: never;
      getOptionLabel?: never;
      getOptionKey?: never;
    }
  | {
      name: string;
      type: "async-autocomplete";
      label: string;
      options?: never;
      children?: never;
      service: ({
        page,
        search,
      }: {
        page?: number;
        search?: string;
      }) => Promise<FetchResponse>;
      getOptionLabel: (option: any) => string;
      getOptionKey: (option: any) => string;
    }
  | {
      name: string;
      type: "async-select";
      label: string;
      options?: never;
      children?: never;
      service: ({ page }: { page?: number }) => Promise<FetchResponse>;
      getOptionLabel: (option: any) => string;
      getOptionKey: (option: any) => string;
    };
