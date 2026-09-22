import {
  type FormInputPayload,
  type InputFileSettingsFormValue,
  type InputFormValue,
  type InputTypeValue,
} from "../types/forms.type";

export const MAX_FILE_SIZE_DEFAULT = 1048576;

const INPUT_ICONS_PATH = "/assets/images/icons/questionnaire";

/** Option lists are written to one of the `*_options` payload fields. */
type OptionsKey = {
  [K in keyof FormInputPayload]: NonNullable<FormInputPayload[K]> extends string[]
    ? K
    : never;
}[keyof FormInputPayload];

/** How a type exposes the `placeholder` value (hint / paragraph body). */
export type PlaceholderSettings = {
  /** Label above the field in the settings panel. */
  label: string;
  /** Render the field as a multi-line paragraph. */
  multiline?: boolean;
  /** Only reveal the field after pressing "إضافة فقرة". */
  addable?: boolean;
  /**
   * Older records stored this text in `description`, so fall back to it when
   * reading them.
   */
  fromDescription?: boolean;
};

export type InputTypeGroupKey = keyof typeof INPUT_TYPE_GROUP_TITLES;

/**
 * Everything that differs between two input types lives here: the palette
 * entry, which settings the panel shows, and where the value is sent in the
 * payload.
 *
 * Adding a *type* is two edits: an entry below (the `satisfies` clause makes a
 * missing one a compile error) and a preview in `components/InputPreview.tsx`.
 * The palette, the settings panel, validation and payload mapping all follow
 * from this definition.
 *
 * Adding a *setting* to an existing type (min/max lengths on text, say) is
 * four small edits:
 *   1. the field on `InputFormValue` / `FormInputPayload` in `types/forms.type.ts`
 *   2. an optional member here, e.g. `limits?: { min: number; max: number }`
 *   3. render it in `components/InputSettingsPanel.tsx` behind `definition.limits`
 *   4. validate it in `form.schema.ts` and map it in `form.constants.ts`
 */
export type InputTypeDefinition = {
  value: InputTypeValue;
  label: string;
  icon: string;
  group: InputTypeGroupKey;
  /** Shows the attachment settings (allowed types, count, size). */
  file?: boolean;
  /** Shows a hint/paragraph field bound to `placeholder`. */
  placeholder?: PlaceholderSettings;
  /** Shows the option list, written to this payload field. */
  optionsKey?: OptionsKey;
};

const INPUT_TYPE_GROUP_TITLES = {
  text: "النص والإدخال",
  choice: "الاختيار والخيارات",
} as const;

/**
 * Declared in palette order. The `satisfies` clause keeps this exhaustive:
 * adding a member to `InputTypeValue` is a compile error until it is described
 * here, and `value` must match the key it sits under.
 */
export const INPUT_TYPES = {
  text: {
    value: "text",
    label: "حقل إدخال",
    icon: `${INPUT_ICONS_PATH}/paragraph.svg`,
    group: "text",
    placeholder: {
      label: "النص الإرشادي للعنصر (اختياري)",
      fromDescription: true,
    },
  },
  textarea: {
    value: "textarea",
    label: "فقرة",
    icon: `${INPUT_ICONS_PATH}/paragraph.svg`,
    group: "text",
    placeholder: {
      label: "الفقرة",
      multiline: true,
      addable: true,
      fromDescription: true,
    },
  },
  date: {
    value: "date",
    label: "التاريخ",
    icon: `${INPUT_ICONS_PATH}/date.svg`,
    group: "text",
  },
  time: {
    value: "time",
    label: "الوقت",
    icon: `${INPUT_ICONS_PATH}/time.svg`,
    group: "text",
  },
  file: {
    value: "file",
    label: "مرفقات",
    icon: `${INPUT_ICONS_PATH}/file-upload.svg`,
    group: "text",
    file: true,
  },
  select: {
    value: "select",
    label: "قائمة منسدلة",
    icon: `${INPUT_ICONS_PATH}/dropdown-list.svg`,
    group: "choice",
    optionsKey: "select_options",
    placeholder: { label: "النص الإرشادي للعنصر (اختياري)" },
  },
  radio: {
    value: "radio",
    label: "اختيار متعدد",
    icon: `${INPUT_ICONS_PATH}/multiple-choice.svg`,
    group: "choice",
    optionsKey: "radio_options",
  },
  checkbox: {
    value: "checkbox",
    label: "مجموعة مربع الاختيار",
    icon: `${INPUT_ICONS_PATH}/checkboxes.svg`,
    group: "choice",
    optionsKey: "checkbox_options",
  },
} satisfies {
  [K in InputTypeValue]: Omit<InputTypeDefinition, "value" | "group"> & {
    value: K;
    group: InputTypeGroupKey;
  };
};

export type InputTypeKey = keyof typeof INPUT_TYPES;

export type InputTypeGroup = {
  title: string;
  items: InputTypeDefinition[];
};

/** Palette groups, derived so no type can be left out of the palette. */
export const INPUT_TYPE_GROUPS: InputTypeGroup[] = Object.entries(
  INPUT_TYPE_GROUP_TITLES,
).map(([key, title]) => ({
  title,
  items: Object.values(INPUT_TYPES).filter(
    (definition) => definition.group === key,
  ),
}));

/**
 * Looks a type up from a stored value. Unknown values (an old API record, say)
 * resolve to `undefined` so callers can fall back instead of crashing.
 */
export const getInputType = (
  type?: InputTypeValue | string | null,
): InputTypeDefinition | undefined =>
  type && type in INPUT_TYPES
    ? INPUT_TYPES[type as InputTypeKey]
    : undefined;

export const hasOptions = (type?: InputTypeValue | string | null) =>
  Boolean(getInputType(type)?.optionsKey);

export const getDefaultFileSettings = (): InputFileSettingsFormValue => ({
  allowSpecificTypes: false,
  allowedTypes: [],
  maxFiles: 1,
  maxFileSize: MAX_FILE_SIZE_DEFAULT,
});

export const createDefaultInput = (
  type: InputTypeValue = "text",
): InputFormValue => ({
  id: undefined,
  type,
  label: "",
  placeholder: "",
  is_required: false,
  options: getInputType(type)?.optionsKey ? [{ value: "" }, { value: "" }] : [],
  file_settings: getDefaultFileSettings(),
});

/** Copies an input so it can be inserted without sharing nested arrays. */
export const cloneInput = (input: InputFormValue): InputFormValue => ({
  ...input,
  id: undefined,
  options: input.options.map((option) => ({ ...option })),
  file_settings: {
    ...input.file_settings,
    allowedTypes: [...input.file_settings.allowedTypes],
  },
});
