import { fileCapability, getDefaultFileSettings, MAX_FILE_SIZE_DEFAULT } from "./file";
import { optionsCapability } from "./options";
import { placeholderCapability } from "./placeholder";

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
} satisfies Record<CapabilityKey, InputCapability>;