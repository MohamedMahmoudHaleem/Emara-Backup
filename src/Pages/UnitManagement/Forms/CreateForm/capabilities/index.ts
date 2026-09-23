import { dateCapability } from "./date";
import { fileCapability, getDefaultFileSettings, MAX_FILE_SIZE_DEFAULT } from "./file";
import { limitsCapability } from "./limits";
import { optionsCapability } from "./options";
import { placeholderCapability } from "./placeholder";
import { timeCapability } from "./time";

import type { CapabilityKey, InputCapability } from "./types";

export * from "./types";
export { getDefaultFileSettings, MAX_FILE_SIZE_DEFAULT };

/**
 * The capability registry. Input types opt into these by key; the settings
 * panel, schema and mappers all fold over what a type declares.
 */
export const CAPABILITIES = {
  placeholder: placeholderCapability,
  options: optionsCapability,
  file: fileCapability,
  limits: limitsCapability,
  date: dateCapability,
  time: timeCapability,
} satisfies Record<CapabilityKey, InputCapability>;