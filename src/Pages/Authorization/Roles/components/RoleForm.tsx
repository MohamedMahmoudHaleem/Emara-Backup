import CustomInput from "@/Components/CustomInput";
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  Typography,
} from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { IRoleForm } from "../types/role.type";
import { useQuery } from "@tanstack/react-query";
import { getPermissionsService } from "@/services/authorization";
import Loader from "@/Components/Loader";

interface Props {
  btnText?: string;
  onClose?: () => void;
  btnClick?: () => void;
  isLoading: boolean;
}

export default function RoleForm({
  onClose,
  btnText = "إرسال",
  btnClick,
  isLoading,
}: Props) {
  const {
    control,
    formState: { errors },
    setValue,
  } = useFormContext<IRoleForm>();

  const { data, isPending } = useQuery({
    queryFn: async () => getPermissionsService(),
    queryKey: ["get-permissions"],
  });

  return (
    <>
      {isPending ? (
        <Loader />
      ) : (
        <>
          <Grid container spacing={2}>
            <Grid size={12}>
              <Controller
                name="name"
                control={control}
                render={({ field }) => (
                  <CustomInput
                    required
                    {...field}
                    label="اسم الدور"
                    fullWidth
                    placeholder="اسم الدور"
                    error={!!errors.name}
                    helperText={errors?.name?.message}
                  />
                )}
              />
            </Grid>

            <Controller
              name="permissions"
              control={control}
              render={({ field }) => (
                <>
                  <Grid size={12}>
                    <Typography variant="body2" sx={{ mb: 1 }}>
                      صلاحيات الدور
                    </Typography>
                  </Grid>
                  <Grid size={12}>
                    <FormControl
                      // disabled={field?.disabled}
                      error={!!errors?.permissions}
                    >
                      <Grid container spacing={2}>
                        {data?.map(
                          (permission: { id: number; name: string }) => (
                            <Grid key={permission?.id} size={4}>
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    sx={{
                                      cursor: field?.disabled
                                        ? "default"
                                        : "pointer",
                                    }}
                                    disableRipple={field?.disabled}
                                    readOnly={field?.disabled}
                                    checked={field?.value?.includes(
                                      permission?.id,
                                    )}
                                    onClick={(e) =>
                                      field?.disabled && e.preventDefault()
                                    }
                                    onChange={(e, v) => {
                                      e.preventDefault();
                                      if (!field?.disabled) {
                                        if (v)
                                          setValue("permissions", [
                                            ...(field?.value ?? []),
                                            permission?.id,
                                          ]);
                                        else
                                          setValue(
                                            "permissions",
                                            field?.value?.filter(
                                              (p) => p !== permission?.id,
                                            ),
                                          );
                                      }
                                    }}
                                  />
                                }
                                label={permission?.name}
                              />
                            </Grid>
                          ),
                        )}
                      </Grid>

                      {!!errors?.permissions && (
                        <FormHelperText>
                          {errors?.permissions?.message || "هذا الحقل مطلوب"}
                        </FormHelperText>
                      )}
                    </FormControl>
                  </Grid>
                </>
              )}
            />
          </Grid>

          <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
            {btnClick ? (
              <Button
                type="button"
                variant="contained"
                fullWidth
                onClick={btnClick}
                key="btn"
              >
                {btnText}
              </Button>
            ) : (
              <Button
                loading={isLoading}
                type="submit"
                variant="contained"
                fullWidth
              >
                {btnText}
              </Button>
            )}
            {onClose && (
              <Button
                disabled={isLoading}
                onClick={onClose}
                variant="outlined"
                fullWidth
              >
                إغلاق
              </Button>
            )}
          </Box>
        </>
      )}
    </>
  );
}
