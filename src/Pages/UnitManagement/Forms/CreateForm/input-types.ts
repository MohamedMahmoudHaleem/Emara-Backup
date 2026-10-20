import type { InputFormValue, InputTypeValue } from "../types/forms.type";

import {
  CAPABILITIES,
  capabilityEntries,
  getDefaultFileSettings,
  type CapabilityConfigs,
} from "./capabilities";

const INPUT_ICONS_PATH = "/assets/images/icons/questionnaire";

const INPUT_TYPE_GROUP_TITLES = {
  text: "النص والإدخال",
  choice: "الاختيار والخيارات",
} as const;

export type InputTypeGroupKey = keyof typeof INPUT_TYPE_GROUP_TITLES;

/**
 * Everything that differs between two input types: the palette entry, and which
 * capabilities the type opts into. All behavior — defaults, validation, API
 * mapping and the settings-panel sections — is owned by each capability in
 * `capabilities/`; the orchestrators below just fold them, so they never need
 * to change.
 *
 * Adding a *type* is two edits: an entry here (the `satisfies` clause makes a
 * missing one a compile error) and a preview in `components/InputPreview.tsx`.
 *
 * Adding a *setting* to an existing type (min/max lengths on text, say) is:
 *   1. a new payload/form field in `types/forms.type.ts`
 *   2. a new capability module implementing `InputCapability` in `capabilities/`
 *   3. one line here declaring it, e.g. `limits: { min: 1, max: 255 }`
 * Nothing else changes.
 */
export type InputTypeSpec = {
  label: string;
  icon: string;
  group: InputTypeGroupKey;
  capabilities: Partial<CapabilityConfigs>;
};

/**
 * Declared in palette order. The `satisfies` clause keeps this exhaustive and
 * free of stray keys.
 */
export const INPUT_TYPES = {
  text: {
    label: "حقل إدخال",
    icon: `${INPUT_ICONS_PATH}/paragraph.svg`,
    group: "text",
    capabilities: {
      placeholder: {
        label: "النص الإرشادي للعنصر (اختياري)",
        fromDescription: true,
      },
      limits: { maxLimit: 255 },
    },
  },
  textarea: {
    label: "فقرة",
    icon: `${INPUT_ICONS_PATH}/paragraph.svg`,
    group: "text",
    capabilities: {
      placeholder: {
        label: "الفقرة",
        multiline: true,
        addable: true,
        fromDescription: true,
      },
      limits: { maxLimit: 5000 },
    },
  },
  date: {
    label: "التاريخ",
    icon: `${INPUT_ICONS_PATH}/date.svg`,
    group: "text",
    capabilities: { date: true },
  },
  time: {
    label: "الوقت",
    icon: `${INPUT_ICONS_PATH}/time.svg`,
    group: "text",
    capabilities: { time: true },
  },
  file: {
    label: "مرفقات",
    icon: `${INPUT_ICONS_PATH}/file-upload.svg`,
    group: "text",
    capabilities: { file: true },
  },
  select: {
    label: "قائمة منسدلة",
    icon: `${INPUT_ICONS_PATH}/dropdown-list.svg`,
    group: "choice",
    capabilities: {
      placeholder: { label: "النص الإرشادي للعنصر (اختياري)" },
      options: true,
    },
  },
  radio: {
    label: "اختيار من متعدد",
    icon: `${INPUT_ICONS_PATH}/multiple-choice.svg`,
    group: "choice",
    capabilities: { options: true },
  },
  checkbox: {
    label: "مجموعة مربع الاختيار",
    icon: `${INPUT_ICONS_PATH}/checkboxes.svg`,
    group: "choice",
    capabilities: { options: true },
  },
} satisfies Record<InputTypeValue, InputTypeSpec>;

export type InputTypeKey = keyof typeof INPUT_TYPES;

/** A palette entry carries its key back around so callers can use it. */
export type InputType = { value: InputTypeValue } & InputTypeSpec;

export type InputTypeGroup = {
  title: string;
  items: InputType[];
};

/** Palette groups, derived so no type can be left out of the palette. */
export const INPUT_TYPE_GROUPS: InputTypeGroup[] = (
  Object.keys(INPUT_TYPE_GROUP_TITLES) as InputTypeGroupKey[]
).map((group) => ({
  title: INPUT_TYPE_GROUP_TITLES[group],
  items: (Object.entries(INPUT_TYPES) as [InputTypeValue, InputTypeSpec][])
    .filter(([, spec]) => spec.group === group)
    .map(([value, spec]) => ({ ...spec, value })),
}));

/**
 * Looks a type up from a stored value. Unknown values (an old API record, say)
 * resolve to `undefined` so callers can fall back instead of crashing.
 */
export const getInputType = (
  type?: InputTypeValue | string | null,
): InputTypeSpec | undefined =>
  type && type in INPUT_TYPES
    ? INPUT_TYPES[type as InputTypeKey]
    : undefined;

/** A fresh input with the neutral defaults and the type's capability seeds. */
export const createDefaultInput = (
  type: InputTypeValue = "text",
): InputFormValue => {
  const input: InputFormValue = {
    id: undefined,
    type,
    label: "",
    placeholder: "",
    is_required: false,
    options: [],
    limits: { min: 1, max: 255 },
    file_settings: getDefaultFileSettings(),
    date_settings: { min: "", max: "", calendarType: "gregorian" },
    time_settings: { time: "" },
  };

  for (const [key, config] of capabilityEntries(
    getInputType(type)?.capabilities,
  )) {
    const defaults = CAPABILITIES[key].createDefaults?.(config);

    if (defaults) {
      Object.assign(input, defaults);
    }
  }

  return input;
};

/** Copies an input so it can be inserted without sharing nested arrays. */
export const cloneInput = (input: InputFormValue): InputFormValue => ({
  ...input,
  id: undefined,
  options: input.options.map((option) => ({ ...option })),
  limits: { ...input.limits },
  file_settings: {
    ...input.file_settings,
    allowedTypes: [...input.file_settings.allowedTypes],
  },
  date_settings: { ...input.date_settings },
  time_settings: { ...input.time_settings },
});