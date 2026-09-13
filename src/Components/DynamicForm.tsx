import { Grid } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import CustomInput from "./CustomInput";

export interface IInput {
  type: string;
  size: number;
  label: string;
  name: string;
  placeholder?: string;

}

type Props = { inputs: IInput[] };

export default function DynamicForm({ inputs }: Props) {
  const {
    control,
    formState: { errors },
    setValue,
    watch,
  } = useFormContext();

  return (
    <Grid container spacing={2}>
      {inputs?.map((input) => (
        <Grid size={12}>
          {
            {
              text: (
                <Controller
                  name="interview_topic"
                  control={control}
                  render={({ field }) => (
                    <CustomInput
                      fullWidth
                      label={input?.label}
                      required
                      placeholder={input?.placeholder}
                      {...field}
                      sx={{ height: "56px" }}
                    />
                  )}
                />
              ),
            }[input?.type]
          }
        </Grid>
      ))}
    </Grid>
  );
}
