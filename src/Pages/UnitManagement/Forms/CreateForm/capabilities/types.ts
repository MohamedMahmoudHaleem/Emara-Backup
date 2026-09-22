import type { ComponentType } from "react";
import type { Control } from "react-hook-form";
import type { AnySchema } from "yup";

import type {
  CreateFormFormValues,
  FormInputPayload,
  FormInputResponse,
  InputFormValue,
} from "../../types/forms.type";

/** Option lists are written to one of the `*_options` payload fields. */
export type OptionsKey = Exclude<
  {
    [K in keyof FormInputPayload]: NonNullable<FormInputPayload[K]> extends string[]
      ? K
      : never;
  }[keyof FormInputPayload],
  undefined
>;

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
   * reading them. Also marks the paragraph body, which allows a longer value.
   */
  fromDescription?: boolean;
};

export type CapabilityKey = "placeholder" | "options" | "file";

/**
 * The config a type can attach to each capability. `file: true` means "no
 * config"; the other two carry the settings their sections need.
 */
export type CapabilityConfigs = {
  placeholder: PlaceholderSettings;
  options: { payloadKey: OptionsKey };
  file: true;
};

export type CapabilityConfig = CapabilityConfigs[CapabilityKey];

export type SettingsSectionProps = {
  control: Control<CreateFormFormValues>;
  index: number;
  /** The config the owning type declared for this capability. */
  config: CapabilityConfig;
};

/**
 * A building block an input type can opt into. A capability fully owns one
 * slice of an input: its defaults, its validation, its API mapping and its
 * settings-panel UI. Adding a new setting is a new module that implements this
 * interface plus one line on the type — the panel, schema and mappers fold
 * whatever the type declares, so they never change.
 *
 * Params are intentionally loose: the `config` a type wrote is validated once
 * by the `satisfies Record<InputTypeValue, InputTypeSpec>` clause on the
 * registry, then routed by key. Each capability narrows its own config on the
 * way in.
 */
export type InputCapability = {
  key: CapabilityKey;
  /**
   * Extra defaults the neutral base input doesn't carry (e.g. an option list
   * starts with two blank rows). Omit when the base value already fits.
   */
  createDefaults?: (config: CapabilityConfig) => Partial<InputFormValue>;
  /** Validation fields, merged over the neutral base schema. */
  schemaFields: (config: CapabilityConfig) => Record<string, AnySchema>;
  toPayload: (
    config: CapabilityConfig,
    input: InputFormValue,
    payload: FormInputPayload,
  ) => void;
  fromResponse: (
    config: CapabilityConfig,
    response: FormInputResponse,
    formValue: InputFormValue,
  ) => void;
  SettingsSection: ComponentType<SettingsSectionProps>;
};

/**
 * Yields the capabilities a type declared, in declaration order. Keys present
 * in `Partial<CapabilityConfigs>` are always defined, so the cast is safe.
 */
export const capabilityEntries = (
  capabilities: Partial<CapabilityConfigs> | undefined,
): [CapabilityKey, CapabilityConfig][] =>
  (Object.entries(capabilities ?? {}) as [
    CapabilityKey,
    CapabilityConfig,
  ][]).map(([key, config]) => [key, config]);