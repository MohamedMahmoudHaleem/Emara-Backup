"use client";

import {
  CircularProgress,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  SelectProps,
  SxProps,
  Typography,
} from "@mui/material";
import { forwardRef, useEffect } from "react";

interface Option {
  id?: string | number;
  label?: string;
  value?: string | number;
}

type SelectInputProps = {
  label?: string;
  options: Option[];
  renderLabel?: (option: Option) => string;
  renderValue?: (option: Option) => string | number;
  error?: boolean;
  sx?: SxProps;
  value?: string | number | boolean | string[];
  defaultValue?: string | number;
  onChange?: (value: string | number | boolean) => void;
  disabled?: boolean;
  helperText?: string;
  loading?: boolean;
  allowNone?: boolean;
  isDisabled?: boolean;
} & Omit<SelectProps, "value" | "onChange" | "defaultValue">;

const CustomSelect = forwardRef<HTMLSelectElement, SelectInputProps>(
  (
    {
      label,
      options,
      renderLabel,
      renderValue,
      error,
      sx,
      value = "",
      defaultValue,
      onChange,
      isDisabled,
      helperText,
      loading,
      allowNone,
      disabled = false,
      ...props
    },
    ref
  ) => {
    useEffect(() => {
      if (defaultValue && value === undefined && onChange) {
        onChange(defaultValue);
      }
    }, [defaultValue, value, onChange]);

    return (
      <>
        <InputLabel style={{ marginBottom: 8 }}>
          <Typography variant="body2" color="text.primary">
            {label}
          </Typography>
        </InputLabel>
        <FormControl error={error} sx={{ width: 1 }} disabled={isDisabled}>
          <Select
            size="small"
            labelId="select-models-label"
            onChange={
              onChange
                ? (e) => onChange(e.target.value as string | number)
                : undefined
            }
            defaultValue={defaultValue}
            value={value}
            ref={ref}
            sx={{ borderRadius: "8px", zIndex: 1400, ...sx }}
            disabled={isDisabled}
            MenuProps={{ sx: { maxHeight: "350px" } }}
            inputProps={{ ...props?.inputProps, readOnly: disabled }}
            {...props}
          >
            {allowNone && (
              <MenuItem value="">
                <em>{"لا شيء"}</em>
              </MenuItem>
            )}
            {options?.map((option) => (
              <MenuItem
                key={option?.id ?? renderValue?.(option) ?? option?.value}
                value={renderValue ? renderValue(option) : option?.value}
              >
                {renderLabel ? renderLabel(option) : option?.label}
              </MenuItem>
            ))}
            {loading && (
              <MenuItem sx={{ display: "grid", placeItems: "center" }}>
                <CircularProgress size={22} />
              </MenuItem>
            )}
          </Select>
          {error && (
            <FormHelperText>{helperText || "هذا الحقل مطلوب"}</FormHelperText>
          )}
        </FormControl>
      </>
    );
  }
);

export default CustomSelect;
