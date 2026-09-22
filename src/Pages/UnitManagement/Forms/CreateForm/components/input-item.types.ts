import {
  type Control,
  type FieldArrayWithId,
  type UseFormSetValue,
} from "react-hook-form";

export type InputItemProps = {
  control: Control<any>;
  index: number;
  selected?: boolean;
  disableRemove: boolean;
  onSelect: () => void;
  onDuplicate: () => void;
  onRemove: () => void;
  readOnly?: boolean;
};

export type UseInputItemArgs = {
  control: Control<any>;
  index: number;
  setValue: UseFormSetValue<any>;
  readOnly?: boolean;
};

export type InputFileDefaults = {
  allowSpecificTypes: boolean;
  allowedTypes: string[];
  maxFiles: number;
  maxFileSize: number;
};

export type InputScaleDefaults = {
  from: number;
  to: number;
};

export type UseInputItemResult = {
  inputType: string;
  options: FieldArrayWithId<any, "inputs", "id">[];
  addOption: () => void;
  removeOption: (optionIndex: number) => void;
  shouldRenderOptions: boolean;
  allowSpecificTypesValue: boolean;
  fileDefaults: InputFileDefaults;
  scaleDefaults: InputScaleDefaults;
  currentScaleSettings?: { from?: number; to?: number };
  fileTypeOptions: Array<{ value: string; label: string }>;
  maxFileCountOptions: number[];
  maxFileSizeOptions: Array<{ label: string; value: number }>;
  scaleFromOptions: number[];
  scaleToOptions: number[];
};

export type InputOptionsListProps = {
  control: Control<any>;
  index: number;
  inputType: string;
  options: FieldArrayWithId<any, "inputs", "id">[];
  onAddOption: () => void;
  onRemoveOption: (optionIndex: number) => void;
  readOnly?: boolean;
};

export type InputFileSettingsProps = {
  control: Control<any>;
  index: number;
  allowSpecificTypesValue: boolean;
  fileDefaults: InputFileDefaults;
  fileTypeOptions: Array<{ value: string; label: string }>;
  maxFileCountOptions: number[];
  maxFileSizeOptions: Array<{ label: string; value: number }>;
  readOnly?: boolean;
};

export type InputScaleSettingsProps = {
  control: Control<any>;
  index: number;
  scaleDefaults: InputScaleDefaults;
  scaleFromOptions: number[];
  scaleToOptions: number[];
  currentScaleSettings?: { from?: number; to?: number };
  readOnly?: boolean;
};
