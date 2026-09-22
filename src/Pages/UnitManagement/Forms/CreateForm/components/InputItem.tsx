import { Box, IconButton, Stack, Typography } from "@mui/material";
import { useFormState, useWatch, type Control } from "react-hook-form";

import { SvgColor } from "@/Components/SvgColor";

import type { CreateFormFormValues } from "../../types/forms.type";
import { InputPreview } from "./InputPreview";

export type InputItemProps = {
  control: Control<CreateFormFormValues>;
  index: number;
  selected?: boolean;
  disableRemove: boolean;
  onSelect: () => void;
  onDuplicate: () => void;
  onRemove: () => void;
  readOnly?: boolean;
};

/**
 * Editing happens in the settings panel, so an input's validation errors
 * would otherwise be invisible unless it happens to be selected. Surface the
 * first message on the preview card instead.
 */
function findFirstErrorMessage(node: unknown): string | undefined {
  if (!node || typeof node !== "object") {
    return undefined;
  }

  const message = (node as { message?: unknown }).message;
  if (typeof message === "string" && message) {
    return message;
  }

  const entries = Array.isArray(node)
    ? node
    : Object.entries(node)
        .filter(([key]) => key !== "ref" && key !== "type")
        .map(([, value]) => value);

  for (const entry of entries) {
    const found = findFirstErrorMessage(entry);
    if (found) {
      return found;
    }
  }

  return undefined;
}

export function InputItem({
  control,
  index,
  selected = false,
  disableRemove,
  onSelect,
  onDuplicate,
  onRemove,
  readOnly = false,
}: InputItemProps) {
  const { errors } = useFormState({ control, name: `inputs.${index}` });
  const errorMessage = findFirstErrorMessage(errors.inputs?.[index]);

  const input = useWatch({ control, name: `inputs.${index}` });

  return (
    <Box
      onClick={readOnly ? undefined : onSelect}
      sx={{
        border: "2px solid",
        borderColor: errorMessage
          ? "error.main"
          : selected
            ? "rgba(22, 22, 22, 1)"
            : "rgba(229, 231, 235, 1)",
        boxShadow: selected
          ? "0px 12px 16px -4px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)"
          : "none",
        borderRadius: "16px",
        p: "16px",
        backgroundColor: "#fff",
        cursor: readOnly ? "default" : "pointer",
      }}
    >
      <Stack gap="8px">
        {readOnly ? null : (
          <Stack direction="row" justifyContent="flex-end" gap="8px">
            <IconButton
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onDuplicate();
              }}
              sx={{ width: 32, height: 32, borderRadius: "4px" }}
            >
              <SvgColor width={20} src="/assets/images/icons/copy.svg" />
            </IconButton>

            <IconButton
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onRemove();
              }}
              disabled={disableRemove}
              sx={{ width: 32, height: 32, borderRadius: "4px" }}
            >
              <SvgColor width={20} src="/assets/images/icons/delete.svg" />
            </IconButton>
          </Stack>
        )}

        <Stack gap="12px">
          <Typography
            sx={{
              fontSize: 16,
              lineHeight: "24px",
              color: input?.label
                ? "rgba(22, 22, 22, 1)"
                : "rgba(108, 115, 127, 1)",
            }}
          >
            {input?.label || "عنوان العنصر"}
            {input?.is_required ? (
              <Box component="span" sx={{ color: "error.main", ml: "4px" }}>
                *
              </Box>
            ) : null}
          </Typography>

          {input ? <InputPreview control={control} input={input} /> : null}

          {errorMessage ? (
            <Typography sx={{ fontSize: 14, color: "error.main" }}>
              {errorMessage}
            </Typography>
          ) : null}
        </Stack>
      </Stack>
    </Box>
  );
}
