import { AsyncAutoComplete } from "@/Components/AsyncAutoComplete";
import { AsyncSelect } from "@/Components/AsyncSelect";
import CustomInput from "@/Components/CustomInput";
import CustomSelect from "@/Components/CustomSelect";
import DateInput from "@/Components/DateInput";
import DateTimeInput from "@/Components/DateTimeInput";
import TimeInput from "@/Components/TimeInput";
import Ratings from "@/Pages/Services/OtherServices/Offers/components/Ratings";
import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid,
  Radio,
  RadioGroup,
  Stack,
  Typography,
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { IFilter } from "./types/filter.type";
import CustomCheckbox from "@/Components/CustomCheckbox";

type Props = {
  filters: IFilter[];
  value?: Record<string, any>;
  setValue: React.Dispatch<
    React.SetStateAction<Record<string, any> | undefined>
  >;
  onClose?: () => void;
  handlePageChange?: (page: number) => void;
};

export default function FiltersDynamicForm({
  filters,
  value,
  setValue,
  onClose,
  handlePageChange,
}: Props) {
  const { control, handleSubmit, reset } = useForm({
    defaultValues: { ...value },
  });
  const onSubmit = handleSubmit((data) => {
    setValue(data);
    handlePageChange?.(1);
    onClose?.();
  });
  const handleClose = () => {
    reset(value);
    onClose?.();
  };

  return (
    <form onSubmit={onSubmit}>
      <Stack spacing={2}>
        {filters?.map(
          ({
            label,
            type,
            name,
            options,
            children,
            service,
            getOptionLabel,
            getOptionKey,
          }) => (
            <Box>
              {
                {
                  text: name && (
                    <Controller
                      name={name}
                      control={control}
                      render={({ field }) => (
                        <CustomInput
                          {...field}
                          label={label}
                          fullWidth
                          placeholder={label}
                        />
                      )}
                    />
                  ),

                  number: name && (
                    <Controller
                      name={name}
                      control={control}
                      render={({ field }) => (
                        <CustomInput
                          {...field}
                          label={label}
                          fullWidth
                          placeholder={label}
                          type="number"
                        />
                      )}
                    />
                  ),

                  date: name && (
                    <Controller
                      name={name}
                      control={control}
                      render={({ field }) => (
                        <DateTimeInput {...field} label={label} />
                      )}
                    />
                  ),

                  select: options && name && (
                    <Controller
                      name={name}
                      control={control}
                      render={({ field }) => (
                        <CustomSelect
                          {...field}
                          label={label}
                          displayEmpty
                          options={options}
                          placeholder={label}
                        />
                      )}
                    />
                  ),

                  checkbox: name && (
                    <Controller
                      name={name}
                      control={control}
                      render={({ field }) => (
                        <FormControlLabel
                          {...field}
                          onChange={(_, checked) => {
                            field.onChange(checked);
                          }}
                          control={
                            <CustomCheckbox
                              checked={field?.value}
                              sx={{ p: 0, mr: 1 }}
                            />
                          }
                          label={label}
                          style={{ margin: 0 }}
                        />
                      )}
                    />
                  ),

                  rate: name && (
                    <Controller
                      name={name}
                      control={control}
                      render={({ field }) => (
                        <FormControl>
                          <FormLabel id="rate-label">{label}</FormLabel>
                          <RadioGroup
                            {...field}
                            aria-labelledby="rate-label"
                            name={name}
                          >
                            {[1, 2, 3, 4, 5].map((value) => (
                              <FormControlLabel
                                value={value}
                                control={<Radio />}
                                label={<Ratings value={value} />}
                              />
                            ))}
                          </RadioGroup>
                        </FormControl>
                      )}
                    />
                  ),
                  "async-autocomplete": name && (
                    <Controller
                      name={name}
                      control={control}
                      render={({ field }) => (
                        <>
                          {service && (
                            <AsyncAutoComplete
                              {...field}
                              fetchItems={service}
                              label={label}
                              getOptionLabel={getOptionLabel}
                              getOptionKey={getOptionKey}
                              placeholder={label}
                            />
                          )}
                        </>
                      )}
                    />
                  ),
                  "async-select": name && (
                    <Controller
                      name={name}
                      control={control}
                      render={({ field }) => (
                        <>
                          {service && (
                            <AsyncSelect
                              {...field}
                              fetchItems={service}
                              label={label}
                              renderLabel={getOptionLabel}
                              renderValue={getOptionKey}
                            />
                          )}
                        </>
                      )}
                    />
                  ),

                  "time-range": (
                    <>
                      <Typography
                        style={{ marginBottom: 8 }}
                        variant="body2"
                        color="text.primary"
                      >
                        {label}
                      </Typography>
                      <Grid container spacing={2}>
                        {children?.map((child) => (
                          <Grid size={{ xs: 12, md: 6 }}>
                            {child?.name && (
                              <Controller
                                name={child?.name}
                                control={control}
                                render={({ field }) => (
                                  <TimeInput
                                    {...field}
                                    label={child?.label}
                                    disablePast={false}
                                  />
                                )}
                              />
                            )}
                          </Grid>
                        ))}
                      </Grid>
                    </>
                  ),
                  "date-range": (
                    <>
                      <Typography
                        style={{ marginBottom: 8 }}
                        variant="body2"
                        color="text.primary"
                      >
                        {label}
                      </Typography>
                      <Grid container spacing={2}>
                        {children?.map((child) => (
                          <Grid size={{ xs: 12, md: 6 }}>
                            {child?.name && (
                              <Controller
                                name={child?.name}
                                control={control}
                                render={({ field }) => (
                                  <DateInput
                                    {...field}
                                    label={child?.label}
                                    disablePast={false}
                                  />
                                )}
                              />
                            )}
                          </Grid>
                        ))}
                      </Grid>
                    </>
                  ),
                  "date-time-range": (
                    <>
                      <Typography
                        style={{ marginBottom: 8 }}
                        variant="body2"
                        color="text.primary"
                      >
                        {label}
                      </Typography>
                      <Grid container spacing={2}>
                        {children?.map((child) => (
                          <Grid size={{ xs: 12, md: 6 }}>
                            {child?.name && (
                              <Controller
                                name={child?.name}
                                control={control}
                                render={({ field }) => (
                                  <DateTimeInput
                                    {...field}
                                    label={child?.label}
                                    disablePast={false}
                                  />
                                )}
                              />
                            )}
                          </Grid>
                        ))}
                      </Grid>
                    </>
                  ),
                }[type ?? "text"]
              }
            </Box>
          ),
        )}

        <Button
          startIcon={<img src="/assets/images/icons/close.svg" />}
          size="small"
          onClick={() => {
            // setValue(undefined);
            reset(
              value
                ? Object.keys(value)?.reduce(
                    (acc, key) => ({ ...acc, [key]: "" }),
                    {},
                  )
                : undefined,
            );
            // handlePageChange?.(1);
          }}
          color="inherit"
          sx={{ width: "fit-content" }}
        >
          مسح الفلتر
        </Button>
      </Stack>

      <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
        <Button type="submit" variant="contained" fullWidth>
          عرض النتائج
        </Button>

        {onClose && (
          <Button onClick={handleClose} variant="outlined" fullWidth>
            إغلاق
          </Button>
        )}
      </Box>
    </form>
  );
}
