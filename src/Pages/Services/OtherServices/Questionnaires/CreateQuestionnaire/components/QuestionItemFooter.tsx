import { FormControlLabel, IconButton, Stack, Switch } from "@mui/material";
import { Controller } from "react-hook-form";

import { SvgColor } from "@/Components/SvgColor";

import { type QuestionItemFooterProps } from "./question-item.types";

export function QuestionItemFooter({
  control,
  index,
  disableRemove,
  onDuplicate,
  onRemove,
  readOnly = false,
}: QuestionItemFooterProps) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="end"
      gap={2.5}
      sx={{ mt: 3 }}
    >
      <Controller
        control={control}
        name={`questions.${index}.is_required`}
        render={({ field }) => (
          <FormControlLabel
            sx={{ flexDirection: "row-reverse" }}
            disabled={readOnly}
            control={
              <Switch
                {...field}
                checked={Boolean(field.value)}
                onChange={(event) => field.onChange(event.target.checked)}
                disabled={readOnly}
              />
            }
            label="متطلب"
          />
        )}
      />

      {readOnly ? null : (
        <>
          <IconButton type="button" onClick={onDuplicate}>
            <SvgColor width={20} src="/assets/images/icons/copy.svg" />
          </IconButton>

          <IconButton type="button" onClick={onRemove} disabled={disableRemove}>
            <SvgColor width={20} src="/assets/images/icons/delete.svg" />
          </IconButton>
        </>
      )}
    </Stack>
  );
}
