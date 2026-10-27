import CustomCheckbox from "@/Components/CustomCheckbox";
import {
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  Typography,
} from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";

type Props = {
  name: string;
  label: string;
  options: { label: string; value: string }[];
  required?: boolean;
};

// a checkboxes group (array value) with a "الكل" checkbox on top
export default function CheckboxGroupWithAll({
  name,
  label,
  options,
  required,
}: Props) {
  const {
    control,
    formState: { errors, disabled },
  } = useFormContext();

  const errorMessage = name
    .split(".")
    .reduce((acc: any, key) => acc?.[key], errors)?.message as
    | string
    | undefined;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const selected: string[] = field.value ?? [];
        const allValues = options.map((option) => option.value);
        const isAllSelected =
          !!options.length && allValues.every((v) => selected.includes(v));

        const toggle = (value: string, checked: boolean) =>
          field.onChange(
            checked
              ? [...selected, value]
              : selected.filter((item) => item !== value),
          );

        return (
          <FormControl fullWidth error={!!errorMessage} component="fieldset">
            <Typography sx={{ mb: 1 }} variant="body2" color="text.primary">
              {required && (
                <Typography component="span" color="error" mr={0.5}>
                  *
                </Typography>
              )}
              {label}
            </Typography>

            <FormControlLabel
              sx={{ m: 0, mb: 1, gap: 1, width: "fit-content" }}
              label="الكل"
              control={
                <CustomCheckbox
                  disabled={disabled}
                  sx={{ p: 0 }}
                  checked={isAllSelected}
                  onChange={(_, checked) =>
                    field.onChange(checked ? allValues : [])
                  }
                />
              }
            />

            <Grid container spacing={1}>
              {options.map((option) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={option.value}>
                  <FormControlLabel
                    sx={{ m: 0, gap: 1 }}
                    label={option.label}
                    control={
                      <CustomCheckbox
                        disabled={disabled}
                        sx={{ p: 0 }}
                        checked={selected.includes(option.value)}
                        onChange={(_, checked) => toggle(option.value, checked)}
                      />
                    }
                  />
                </Grid>
              ))}
            </Grid>

            {errorMessage && <FormHelperText>{errorMessage}</FormHelperText>}
          </FormControl>
        );
      }}
    />
  );
}
