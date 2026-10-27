import { Autocomplete, Chip, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { Controller, useFormContext } from "react-hook-form";

type Props = {
  name: string;
  label: string;
  placeholder?: string;
};

// several emails in one field, added on Enter, comma, space or leaving the field
export default function EmailsInput({ name, label, placeholder }: Props) {
  const {
    control,
    formState: { errors, disabled },
  } = useFormContext();
  const [inputValue, setInputValue] = useState("");

  const fieldErrors = name
    .split(".")
    .reduce((acc: any, key) => acc?.[key], errors);
  // the array message, or the first invalid email message
  const errorMessage: string | undefined =
    fieldErrors?.message ??
    (Array.isArray(fieldErrors)
      ? fieldErrors.find((error) => error?.message)?.message
      : undefined);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const emails: string[] = field.value ?? [];

        const addEmails = (text: string) => {
          const newEmails = text
            .split(/[\s,،]+/)
            .map((email) => email.trim())
            .filter((email) => email && !emails.includes(email));
          if (newEmails.length) field.onChange([...emails, ...newEmails]);
          setInputValue("");
        };

        return (
          <>
            <Typography sx={{ mb: 1 }} variant="body2" color="text.primary">
              {label}
            </Typography>
            <Autocomplete
              multiple
              freeSolo
              options={[]}
              value={emails}
              disabled={disabled}
              inputValue={inputValue}
              onInputChange={(_, value, reason) => {
                // a typed separator adds the email
                if (reason === "input" && /[\s,،]$/.test(value)) {
                  addEmails(value);
                  return;
                }
                setInputValue(value);
              }}
              onChange={(_, value) => field.onChange(value as string[])}
              renderValue={(values, getItemProps) =>
                values.map((email, index) => {
                  const { key, ...itemProps } = getItemProps({ index });
                  return (
                    <Chip
                      key={key}
                      label={email}
                      size="small"
                      variant="outlined"
                      sx={{ direction: "ltr" }}
                      {...itemProps}
                    />
                  );
                })
              }
              renderInput={(params) => (
                <TextField
                  {...params}
                  size="small"
                  placeholder={emails.length ? undefined : placeholder}
                  error={!!errorMessage}
                  helperText={errorMessage}
                  onBlur={() => inputValue && addEmails(inputValue)}
                />
              )}
            />
          </>
        );
      }}
    />
  );
}
