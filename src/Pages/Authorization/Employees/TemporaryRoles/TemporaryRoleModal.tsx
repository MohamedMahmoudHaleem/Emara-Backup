import { AsyncSelect } from "@/Components/AsyncSelect";
import CustomModal from "@/Components/CustomModal";
import DateInput from "@/Components/DateInput";
import { SvgColor } from "@/Components/SvgColor";
import {
  createTemporaryRoleService,
  editTemporaryRoleService,
  getRolesService,
} from "@/services/authorization";
import { TObject } from "@/utils/connection/network";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button, Grid } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { format } from "date-fns";
import { Controller, FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { ITemporaryRole, ITemporaryRoleForm } from "../employee.type";

const schema = yup.object({
  started_at: yup
    .date()
    .typeError("تاريخ بداية الصلاحية مطلوب")
    .required("تاريخ بداية الصلاحية مطلوب"),
  ended_at: yup
    .date()
    .typeError("تاريخ نهاية الصلاحية مطلوب")
    .required("تاريخ نهاية الصلاحية مطلوب")
    .min(
      yup.ref("started_at"),
      "تاريخ النهاية يجب أن يكون بعد تاريخ البداية",
    ),
  role_id: yup.number().required("اسم الدور المؤقت مطلوب"),
});

type Props = {
  open: boolean;
  employeeId?: string;
  temporaryRole?: ITemporaryRole | null;
  onClose: () => void;
};

export default function TemporaryRoleModal({
  open,
  employeeId,
  temporaryRole,
  onClose,
}: Props) {
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={temporaryRole ? "تعديل الصلاحية المؤقتة" : "إضافة صلاحية مؤقتة"}
      icon={
        <SvgColor
          src="/assets/images/icons/permissions.svg"
          color="#067647"
        />
      }
    >
      {open && (
        <TemporaryRoleForm
          employeeId={employeeId}
          temporaryRole={temporaryRole}
          onClose={onClose}
        />
      )}
    </CustomModal>
  );
}

function TemporaryRoleForm({
  employeeId,
  temporaryRole,
  onClose,
}: Omit<Props, "open">) {
  const queryClient = useQueryClient();
  const toast = useToaster();
  const isEditing = !!temporaryRole;

  const methods = useForm<ITemporaryRoleForm>({
    resolver: yupResolver(schema),
    defaultValues: temporaryRole
      ? {
          role_id: temporaryRole.role?.id,
          started_at: new Date(temporaryRole.started_at?.string),
          ended_at: new Date(temporaryRole.ended_at?.string),
        }
      : undefined,
  });

  const {
    control,
    handleSubmit,
    setError,
    watch,
    formState: { errors },
  } = methods;

  const onSubmit = handleSubmit((data) =>
    mutate({
      role_id: data.role_id,
      started_at: format(data.started_at, "yyyy-MM-dd HH:mm:ss"),
      ended_at: format(data.ended_at, "yyyy-MM-dd HH:mm:ss"),
    }),
  );

  const { mutate, isPending } = useMutation({
    mutationFn: async (sendData: TObject) => {
      if (!employeeId) return;
      if (temporaryRole)
        return await editTemporaryRoleService({
          employeeId,
          id: temporaryRole.id,
          sendData,
        });
      return await createTemporaryRoleService({ employeeId, sendData });
    },
    onSuccess: (data) => {
      if (data?.code === 200 || data?.code === 201) {
        queryClient.invalidateQueries({
          queryKey: ["get-temporary-roles"],
        });

        toast.success(
          isEditing
            ? {
                title: "تم تعديل الصلاحية المؤقتة بنجاح",
                msg: "تم حفظ التغييرات.",
              }
            : {
                title: "تمت إضافة الصلاحية المؤقتة بنجاح",
                msg: "تمت إضافة الصلاحية المؤقتة للموظف.",
              },
        );
        onClose();
      } else {
        toast.error({ msg: data?.message });
      }
    },
    onError: (err: any) => {
      handleFormErrors(err, setError);
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  return (
    <FormProvider {...methods}>
      <form onSubmit={onSubmit}>
        <Grid container spacing={2}>
          <Grid size={12}>
            <Controller
              name="started_at"
              control={control}
              render={({ field }) => (
                <DateInput
                  {...field}
                  required
                  disablePast={!isEditing}
                  label="تاريخ بداية الصلاحية"
                  error={!!errors?.started_at}
                  helperText={errors?.started_at?.message}
                />
              )}
            />
          </Grid>
          <Grid size={12}>
            <Controller
              name="ended_at"
              control={control}
              render={({ field }) => (
                <DateInput
                  {...field}
                  required
                  disablePast={!isEditing}
                  minDate={watch("started_at") || undefined}
                  label="تاريخ نهاية الصلاحية"
                  error={!!errors?.ended_at}
                  helperText={errors?.ended_at?.message}
                />
              )}
            />
          </Grid>
          <Grid size={12}>
            <Controller
              name="role_id"
              control={control}
              render={({ field }) => (
                <AsyncSelect
                  fetchItems={getRolesService as any}
                  queryKey="temporary-role-roles"
                  renderLabel={(role) => role?.name}
                  renderValue={(role) => role?.id}
                  required
                  fullWidth
                  {...field}
                  label="اسم الدور المؤقت"
                  error={!!errors?.role_id?.message}
                  helperText={errors?.role_id?.message}
                />
              )}
            />
          </Grid>
        </Grid>

        <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
          <Button
            loading={isPending}
            type="submit"
            variant="contained"
            fullWidth
          >
            {isEditing ? "حفظ التغييرات" : "إضافة"}
          </Button>
          <Button
            disabled={isPending}
            onClick={onClose}
            variant="outlined"
            fullWidth
          >
            إغلاق
          </Button>
        </Box>
      </form>
    </FormProvider>
  );
}
