import { FormControl, Grid } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import CustomInput from "../CustomInput";
import CustomSelect from "../CustomSelect";
import { AsyncAutoComplete } from "../AsyncAutoComplete";
import DateInput from "../DateInput";
import { IFormInput } from "./formInput.type";
import { getUsersService } from "@/services/users";

type Props = { inputs: IFormInput[] };

export default function DynamicForm({ inputs }: Props) {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  return (
    <Grid container spacing={2}>
      {inputs?.map((input) => (
        <Grid size={input?.size}>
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
                      required
                      multiline={!!input?.rows}
                      rows={input?.rows}
                      placeholder={input?.placeholder}
                      {...field}
                      sx={{ height: "56px" }}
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
                        required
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
                      required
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

              user: (
                <Controller
                  name={input?.name}
                  control={control}
                  render={({ field }) => (
                    <AsyncAutoComplete
                      {...field}
                      required
                      fetchItems={({ page }) =>
                        getUsersService({ page, me: input?.me ?? false })
                      }
                      label={input?.label}
                      getOptionLabel={(option) => option?.name}
                      getOptionKey={(option) => option?.id}
                      multiple
                      placeholder={input?.placeholder}
                      error={!!errors?.[input?.name]}
                      helperText={errors?.[input?.name]?.message as string}
                    />
                  )}
                />
              ),
            }[input?.type]}
        </Grid>
      ))}
    </Grid>
  );
}
