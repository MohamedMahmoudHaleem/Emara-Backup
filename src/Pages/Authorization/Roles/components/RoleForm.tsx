import CustomCheckbox from "@/Components/CustomCheckbox";
import CustomInput from "@/Components/CustomInput";
import Loader from "@/Components/Loader";
import { getPermissionsService } from "@/services/authorization";
import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  List,
  Typography,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { IRoleForm } from "../types/role.type";
import PermissionTab from "./PermissionTab";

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
  const [searchText, setSearchText] = useState<string>("");
  const [permissions, setPermissions] = useState<{
    label: string;
    permissions: { id: number; name: string }[];
  }>();

  const {
    control,
    formState: { errors },
    setValue,
  } = useFormContext<IRoleForm>();

  const { data, isPending } = useQuery({
    queryFn: async () => getPermissionsService(),
    queryKey: ["get-permissions"],
  });

  const displayedPermissions = useMemo(() => {
    if (!searchText || !data) return data;
    const term = searchText?.toLowerCase();
    return data?.filter((item: { label: string }) =>
      item?.label?.toLowerCase()?.includes(term),
    );
  }, [data, searchText]);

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
              render={({ field }) => {
                const parentChecked = permissions?.permissions?.some(
                  (permission) => field?.value?.includes(permission?.id),
                );

                const ids: number[] =
                  permissions?.permissions?.map(
                    (permission) => permission?.id,
                  ) ?? [];
                return (
                  <>
                    <Grid size={12}>
                      <Typography
                        variant="h6"
                        fontWeight={700}
                        sx={{ mb: 1.5, mt: 0.5 }}
                      >
                        تحديد الصلاحيات
                      </Typography>
                    </Grid>

                    <Grid size={12} container spacing={4}>
                      <Grid size={4}>
                        <CustomInput
                          fullWidth
                          value={searchText}
                          onChange={(e) => setSearchText(e.target.value)}
                          placeholder="بحث"
                          variant="outlined"
                          sx={{ mb: 2.5 }}
                          slotProps={{
                            input: {
                              startAdornment: (
                                <img
                                  style={{ marginLeft: "8px" }}
                                  src="/assets/images/icons/search.svg"
                                  alt=""
                                />
                              ),
                            },
                          }}
                        />
                        <List sx={{ maxHeight: "40dvh", overflow: "auto" }}>
                          {displayedPermissions?.map((permission: any) => (
                            <PermissionTab
                              permission={permission}
                              selected={
                                permissions?.label === permission?.label
                              }
                              onClick={() => setPermissions(permission)}
                            />
                          ))}
                        </List>
                      </Grid>
                      <Grid size={8}>
                        <FormControl error={!!errors?.permissions}>
                          {permissions && (
                            <FormControlLabel
                              {...field}
                              sx={{ mb: 0.5 }}
                              control={
                                <CustomCheckbox
                                  checked={parentChecked}
                                  onChange={(_, v) => {
                                    if (v)
                                      setValue("permissions", [
                                        ...(field?.value ?? []),
                                        ...ids,
                                      ]);
                                    else
                                      setValue(
                                        "permissions",
                                        field?.value?.filter(
                                          (p) => !ids?.includes(p),
                                        ),
                                      );
                                  }}
                                />
                              }
                              label={permissions?.label}
                            />
                          )}
                          {permissions?.permissions?.map(
                            (permission: { id: number; name: string }) => (
                              <FormControlLabel
                                {...field}
                                control={
                                  <CustomCheckbox
                                    checked={field?.value?.includes(
                                      permission?.id,
                                    )}
                                    onChange={(_, v) => {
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
                                    }}
                                  />
                                }
                                label={permission?.name}
                              />
                            ),
                          )}

                          {!!errors?.permissions && (
                            <FormHelperText>
                              {errors?.permissions?.message ||
                                "هذا الحقل مطلوب"}
                            </FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    </Grid>
                  </>
                );
              }}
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
