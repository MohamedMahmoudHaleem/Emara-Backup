import { FormControl, Grid } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import CustomInput from "../CustomInput";
import CustomSelect from "../CustomSelect";
import { AsyncAutoComplete } from "../AsyncAutoComplete";
import DateInput from "../DateInput";
import { IFormInput } from "./formInput.type";
import { getUsersService } from "@/services/users";
import { AsyncSelect } from "../AsyncSelect";
import FileInput from "../FileInput/FileInput";
import { ACCEPTED_FILE_TYPES } from "@/constants/fileFormats";

type Props = { inputs: IFormInput[] };

export default function DynamicForm({ inputs }: Props) {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  return (
    <Grid container spacing={2}>
      {inputs?.map((input) => (
        <Grid size={input?.size ?? 12}>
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
                        required={input?.required}
                        label={input?.label}
                        displayEmpty
                        options={input?.options ?? []}
                        placeholder={input?.placeholder}
                        error={!!errors?.[input?.name]}
                        helperText={errors?.[input?.name]?.message as string}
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
                      error={
                        !!errors?.[input?.name] ||
                        !!errors?.[input?.name]?.message
                      }
                      helperText={
                        (errors?.[input?.name]?.message ||
                          errors?.[input?.name]?.message) as string
                      }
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
                      error={!!errors?.[input?.name]}
                      helperText={errors?.[input?.name]?.message as string}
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
                      error={!!errors?.[input?.name]}
                      helperText={errors?.[input?.name]?.message as string}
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
                      ? (errors?.[input?.name] as any)?.[0]?.message
                      : (errors?.[input?.name]?.message as string)
                  }
                  multiple={input?.multiple}
                  accept={ACCEPTED_FILE_TYPES}
                  setDeletedFiles={input?.setDeletedFiles}
                />
              ),
            }[input?.type]}
        </Grid>
      ))}
    </Grid>
  );
}
