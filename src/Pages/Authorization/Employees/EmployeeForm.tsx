import { AsyncSelect } from "@/Components/AsyncSelect";
import { getRolesService } from "@/services/authorization";
import { Box, Button, Grid } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { IEmployee, IEmployeeForm } from "./employee.type";

interface Props {
  employee?: IEmployee | null;
  btnText?: string;
  onClose?: () => void;
  isLoading: boolean;
}

export default function EmployeeForm({
  employee,
  onClose,
  btnText = "إرسال",
  isLoading,
}: Props) {
  const {
    control,
    formState: { errors },
  } = useFormContext<IEmployeeForm>();

  const assignedRoleIds = employee?.roles?.map((role) => role?.id) ?? [];

  // hide the roles the employee already has
  const fetchRoles = async ({ page }: { page: number }) => {
    const res = await getRolesService({ page });
    return {
      ...res,
      data: res?.data?.filter(
        (role: { id: number }) => !assignedRoleIds.includes(role?.id),
      ),
    };
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid size={12}>
          <Controller
            name="role_id"
            control={control}
            render={({ field }) => (
              <AsyncSelect
                fetchItems={fetchRoles as any}
                queryKey={`employee-roles-${employee?.id}`}
                renderLabel={(role) => role?.name}
                renderValue={(role) => role?.id}
                required
                fullWidth
                {...field}
                label="الدور"
                error={!!errors?.role_id?.message}
                helperText={errors?.role_id?.message}
              />
            )}
          />
        </Grid>
      </Grid>

      <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
        <Button
          loading={isLoading}
          type="submit"
          variant="contained"
          fullWidth
        >
          {btnText}
        </Button>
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
  );
}
