import { ACCEPTED_FILE_TYPES } from "@/constants/fileFormats";
import { getUsersService } from "@/services/users";
import {
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  Radio,
  RadioGroup,
  Stack,
  Typography,
} from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { AsyncAutoComplete } from "../AsyncAutoComplete";
import { AsyncSelect } from "../AsyncSelect";
import CustomCheckbox from "../CustomCheckbox";
import CustomInput from "../CustomInput";
import CustomSelect from "../CustomSelect";
import { CustomSwitch } from "../CustomSwitch";
import DateInput from "../DateInput";
import FileInput from "../FileInput/FileInput";
import TimeInput from "../TimeInput";
import { IFormInput } from "./formInput.type";

type Props = { inputs: IFormInput[] };

export default function DynamicForm({ inputs }: Props) {
  const {
    control,
    formState: { errors, disabled },
  } = useFormContext();

  return (
    <Grid container spacing={2}>
      {inputs?.map((input) => {
        const errorMessage = input?.name
          .replace(/\[(\d+)\]/g, ".$1")
          .split(".")
          .reduce((acc, key) => acc?.[key] as any, errors);

        return (
          <Grid size={input?.size ?? 12} key={input?.name}>
            {input?.customInput ??
              {
                text: (
                  <Controller
                    name={input?.name}
                    control={control}
                    render={({ field }) => (
                      <CustomInput
                        fullWidth
                        label={input?.label}
                        required={input?.required}
                        multiline={!!input?.rows}
                        rows={input?.rows}
                        placeholder={input?.placeholder}
                        slotProps={{
                          input: { style: { backgroundColor: "#fff" } },
                        }}
                        error={!!errorMessage}
                        helperText={errorMessage?.message as any}
                        {...field}
                      />
                    )}
                  />
                ),
                number: (
                  <Controller
                    name={input?.name}
                    control={control}
                    render={({ field }) => (
                      <CustomInput
                        type="number"
                        fullWidth
                        label={input?.label}
                        required={input?.required}
                        multiline={!!input?.rows}
                        rows={input?.rows}
                        placeholder={input?.placeholder}
                        slotProps={{ htmlInput: { min: input?.min } }}
                        style={{ backgroundColor: "#fff" }}
                        error={!!errorMessage}
                        helperText={errorMessage?.message as any}
                        {...field}
                      />
                    )}
                  />
                ),
                select: (
                  <Controller
                    name={input?.name}
                    control={control}
                    render={({ field }) => (
                      <FormControl fullWidth>
                        <CustomSelect
                          {...field}
                          value={
                            field.value ?? (input?.multiple ? [] : undefined)
                          }
                          required={input?.required}
                          multiple={input?.multiple}
                          label={input?.label}
                          displayEmpty
                          options={input?.options ?? []}
                          placeholder={input?.placeholder}
                          error={!!errorMessage}
                          helperText={errorMessage?.message as any}
                          style={{ backgroundColor: "#fff" }}
                        />
                      </FormControl>
                    )}
                  />
                ),

                date: (
                  <Controller
                    name={input?.name}
                    control={control}
                    render={({ field }) => (
                      <DateInput
                        {...field}
                        label={input?.label}
                        required={input?.required}
                        error={!!errorMessage}
                        helperText={errorMessage?.message as any}
                        disablePast={input?.disablePast}
                        calendarType={input?.calendarType}
                      />
                    )}
                  />
                ),

                users: (
                  <Controller
                    name={input?.name}
                    control={control}
                    render={({ field }) => (
                      <AsyncAutoComplete
                        {...field}
                        required={input?.required}
                        fetchItems={({ page }) =>
                          getUsersService({ page, me: input?.me ?? false })
                        }
                        label={input?.label}
                        getOptionLabel={(option) => option?.name}
                        getOptionKey={(option) => option?.id}
                        multiple={input?.multiple}
                        placeholder={input?.placeholder}
                        error={!!errorMessage}
                        helperText={errorMessage?.message as any}
                      />
                    )}
                  />
                ),

                asyncSelect: input?.service && (
                  <Controller
                    name={input?.name}
                    control={control}
                    render={({ field }) => (
                      <AsyncSelect
                        {...field}
                        fetchItems={input?.service}
                        label={input?.label}
                        renderLabel={input?.renderLabel}
                        required={input?.required}
                        error={!!errorMessage}
                        helperText={errorMessage?.message as any}
                        style={{ backgroundColor: "#fff" }}
                      />
                    )}
                  />
                ),
                file: (
                  <FileInput
                    id={input?.name}
                    control={control}
                    label={input?.label}
                    errorMessage={
                      input?.multiple
                        ? errorMessage?.message ||
                          (errorMessage as any)?.[0]?.message
                        : errorMessage?.message
                    }
                    multiple={input?.multiple}
                    accept={ACCEPTED_FILE_TYPES}
                    setDeletedFiles={input?.setDeletedFiles}
                    maxFileSize={input?.maxFileSize}
                  />
                ),

                radio: (
                  <Controller
                    name={input?.name}
                    control={control}
                    render={({ field }) => (
                      <FormControl
                        fullWidth
                        error={!!errorMessage}
                        component="fieldset"
                      >
                        <Typography
                          sx={{ mb: 1 }}
                          variant="body2"
                          color="text.primary"
                        >
                          {input?.required && (
                            <Typography component="span" color="error" mr={0.5}>
                              *
                            </Typography>
                          )}
                          {input?.label}
                        </Typography>
                        <RadioGroup
                          {...field}
                          value={field.value ?? ""}
                          name={input?.name}
                        >
                          <Stack gap="8px" direction="row">
                            {(input?.options ?? []).map((option) => (
                              <FormControlLabel
                                key={option.value}
                                value={option.value}
                                control={
                                  <Radio disabled={disabled} sx={{ ml: 0.5 }} />
                                }
                                label={option.label}
                              />
                            ))}
                          </Stack>
                        </RadioGroup>
                        <FormHelperText>
                          {errorMessage?.message as any}
                        </FormHelperText>
                      </FormControl>
                    )}
                  />
                ),

                checkbox: (
                  <Controller
                    name={input?.name}
                    control={control}
                    render={({ field }) => {
                      const selectedValues: (string | number)[] =
                        field.value ?? [];

                      return (
                        <FormControl
                          fullWidth
                          error={!!errorMessage}
                          component="fieldset"
                        >
                          <Typography
                            sx={{ mb: 1 }}
                            variant="body2"
                            color="text.primary"
                          >
                            {input?.required && (
                              <Typography
                                component="span"
                                color="error"
                                mr={0.5}
                              >
                                *
                              </Typography>
                            )}
                            {input?.label}
                          </Typography>
                          <Stack gap="8px" direction="row">
                            {(input?.options ?? []).map((option) => (
                              <FormControlLabel
                                key={option.value}
                                sx={{ mr: 0 }}
                                label={option.label}
                                control={
                                  <CustomCheckbox
                                    disabled={disabled}
                                    sx={{ p: 0, mr: 1 }}
                                    checked={selectedValues.includes(
                                      option.value,
                                    )}
                                    onChange={(_, checked) =>
                                      field.onChange(
                                        checked
                                          ? [...selectedValues, option.value]
                                          : selectedValues.filter(
                                              (value) => value !== option.value,
                                            ),
                                      )
                                    }
                                  />
                                }
                              />
                            ))}
                          </Stack>
                          <FormHelperText>
                            {errorMessage?.message as any}
                          </FormHelperText>
                        </FormControl>
                      );
                    }}
                  />
                ),

                time: (
                  <Controller
                    name={input?.name}
                    control={control}
                    render={({ field }) => (
                      <TimeInput
                        {...field}
                        value={field.value ?? null}
                        label={input?.label}
                        placeholder={input?.placeholder}
                        required={input?.required}
                        error={!!errorMessage}
                        helperText={errorMessage?.message as any}
                      />
                    )}
                  />
                ),

                switch: (
                  <Controller
                    name={input?.name}
                    control={control}
                    render={({ field }) => (
                      <Stack
                        direction="row"
                        alignItems="center"
                        justifyContent="space-between"
                      >
                        <Typography
                          sx={{
                            fontSize: 16,
                            lineHeight: "24px",
                            color: "rgba(22, 22, 22, 1)",
                          }}
                        >
                          {input?.label}
                        </Typography>
                        <CustomSwitch {...field} checked={!!field.value} />
                      </Stack>
                    )}
                  />
                ),
                custom: input?.component,
              }[input?.type]}
          </Grid>
        );
      })}
    </Grid>
  );
}
