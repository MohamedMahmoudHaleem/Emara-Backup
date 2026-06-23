import { AsyncSelect } from "@/Components/AsyncSelect";
import { getRolesService } from "@/services/authorization";
import { Box, Button, Grid } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { IEmployeeForm } from "./employee.type";

interface Props {
  btnText?: string;
  onClose?: () => void;
  btnClick?: () => void;
  isLoading: boolean;
}

export default function EmployeeForm({
  onClose,
  btnText = "إرسال",
  btnClick,
  isLoading,
}: Props) {
  const {
    control,
    formState: { errors },
  } = useFormContext<IEmployeeForm>();

  return (
    <>
      <Grid container spacing={2}>
        <Grid size={12}>
          <Controller
            name="role_id"
            control={control}
            render={({ field }) => (
              <AsyncSelect
                fetchItems={getRolesService as any}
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
  );
}
