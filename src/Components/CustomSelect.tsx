"use client";

import {
  Box,
  CircularProgress,
  FormControl,
  FormHelperText,
  MenuItem,
  Select,
  SelectProps,
  Typography,
} from "@mui/material";
import { forwardRef } from "react";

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
  value?: string | number | boolean | string[];
  defaultValue?: string | number;
  onChange?: (value: string | number | boolean) => void;
  disabled?: boolean;
  helperText?: string;
  loading?: boolean;
  allowNone?: boolean;
  isDisabled?: boolean;
  placeholder?: string;
  required?: boolean;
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
      placeholder,
      required,
      ...props
    },
    ref,
  ) => {
    return (
      <>
        {label && (
          <Typography
            style={{ marginBottom: 8 }}
            variant="body2"
            color="text.primary"
          >
            {required && !disabled && (
              <Typography component="span" color="error" mr={0.5}>
                *
              </Typography>
            )}
            {label}
          </Typography>
        )}
        <FormControl error={error} sx={{ width: 1 }} disabled={isDisabled}>
          <Select
            size="small"
            labelId="select-models-label"
            onChange={
              onChange
                ? (e) => onChange(e.target.value as string | number)
                : undefined
            }
            IconComponent={(props) => (
              <Box
                {...props}
                sx={{
                  top: "calc(50% - 11.5px) !important",
                }}
              >
                <img src="/assets/images/icons/arrow-down.svg" alt="" />
              </Box>
            )}
            defaultValue={defaultValue}
            value={value}
            ref={ref}
            sx={{ borderRadius: "8px", ...sx }}
            disabled={isDisabled}
            MenuProps={{
              sx: { maxHeight: "350px" },
              // slotProps: { paper: { sx: { maxWidth: "750px" } } },
            }}
            inputProps={{ ...props?.inputProps, readOnly: disabled }}
            displayEmpty={!!placeholder}
            readOnly={disabled}
            {...props}
          >
            {allowNone && (
              <MenuItem value="">
                <Typography style={{ color: "#9e9e9e" }}>{"لا شيء"}</Typography>
              </MenuItem>
            )}
            {placeholder && !value && (
              <MenuItem value="">
                <Typography style={{ color: "#9e9e9e" }}>
                  {placeholder}
                </Typography>
              </MenuItem>
            )}
            {options?.map((option) => (
              <MenuItem
                key={option?.id ?? renderValue?.(option) ?? option?.value}
                value={renderValue ? renderValue(option) : option?.value}
              >
                <Typography
                  sx={{
                    maxWidth: "720px",
                    WebkitLineClamp: 1,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "-webkit-box",
                    WebkitBoxOrient: "vertical",
                    wordBreak: "break-word",
                    whiteSpace: "pre-line",
                  }}
                >
                  {renderLabel ? renderLabel(option) : option?.label}
                </Typography>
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
  },
);

export default CustomSelect;
