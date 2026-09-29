import { AsyncAutoComplete } from "@/Components/AsyncAutoComplete";
import CustomModal from "@/Components/CustomModal";
import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import { SvgColor } from "@/Components/SvgColor";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import { getDepartmentsService } from "@/services/department";
import { getFormsService } from "@/services/form";
import {
  createTicketService,
  editTicketService,
  showTicketService,
} from "@/services/tickets";
import { getWorkflowsService } from "@/services/workflow";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { ITicket } from "../ticket.type";

const schema = yup.object({
  title: yup.string().trim().required("عنوان الطلب مطلوب"),
  workflow_id: yup
    .number()
    .typeError("يجب اختيار مسار العمل")
    .integer()
    .positive()
    .required("يجب اختيار مسار العمل"),
  form_id: yup
    .number()
    .typeError("يجب اختيار نموذج الطلب")
    .integer()
    .positive()
    .required("يجب اختيار نموذج الطلب"),
  department_id: yup
    .number()
    .typeError("يجب اختيار الإدارة المسؤولة")
    .integer()
    .positive()
    .required("يجب اختيار الإدارة المسؤولة"),
  allowed_department_ids: yup
    .array(yup.number().integer().positive().required())
    .min(1, "يجب اختيار إدارة واحدة على الأقل")
    .required("يجب اختيار إدارة واحدة على الأقل"),
  priority: yup.string().required("الأولوية مطلوبة"),
  expected_duration: yup
    .number()
    .typeError("مدة إنجاز الطلب يجب أن تكون رقمًا")
    .integer("مدة إنجاز الطلب يجب أن تكون عددًا صحيحًا")
    .min(1, "مدة إنجاز الطلب يجب أن تكون يومًا واحدًا على الأقل")
    .required("مدة إنجاز الطلب مطلوبة"),
  is_active: yup.boolean().required(),
});

type TicketFormValues = yup.InferType<typeof schema>;

const defaultValues: Partial<TicketFormValues> = {
  is_active: true,
  allowed_department_ids: [],
};

type Props = {
  open: boolean;
  onClose: () => void;
  ticketId?: number;
  isShow?: boolean;
  onEdit?: () => void;
};

export default function TicketFormModal({
  open,
  onClose,
  ticketId,
  isShow,
  onEdit,
}: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const { enums } = useEnums();
  const isEdit = !!ticketId;

  const methods = useForm<TicketFormValues>({
    resolver: yupResolver(schema),
    defaultValues,
    disabled: isShow,
  });
  const {
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = methods;

  const { data: ticket, isFetching } = useQuery<ITicket>({
    queryFn: () => showTicketService({ id: ticketId as number }),
    queryKey: ["show-ticket", ticketId],
    enabled: open && isEdit,
  });

  // fill the form with the ticket in show/edit mode, and clear it in create mode
  useEffect(() => {
    if (!open) return;

    if (!isEdit) {
      reset(defaultValues);
      return;
    }

    if (!ticket) return;

    reset({
      title: ticket.title,
      workflow_id: ticket.workflow?.id,
      form_id: ticket.form?.id,
      department_id: ticket.department?.id,
      allowed_department_ids:
        ticket.allowed_departments?.map((department) => department.id) ?? [],
      priority: ticket.priority?.value,
      expected_duration: ticket.expected_duration,
      is_active: !!ticket.is_active,
    });
  }, [open, isEdit, ticket, reset]);

  const onSubmit = handleSubmit((data) => {
    mutate(data);
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return ticketId
        ? editTicketService({ sendData: formData, id: ticketId })
        : createTicketService({ sendData: formData });
    },
    onSuccess: (data: any) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-tickets"] });
        if (isEdit)
          queryClient.invalidateQueries({
            queryKey: ["show-ticket", ticketId],
          });

        toast.success({
          title: isEdit ? "تم التعديل بنجاح!" : "تمت الإضافة بنجاح!",
          msg: isEdit ? "تم تعديل الطلب الخاص بك" : "تم إضافة طلب جديد",
        });
        reset(defaultValues);
        onClose();
      } else {
        toast.error(data?.message);
      }
    },
    onError: (err: any) => {
      handleFormErrors(err, setError);
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      isLoading={isFetching}
      title={
        isShow ? "عرض الطلب" : isEdit ? "تعديل الطلب" : "إضافة طلب جديد"
      }
      icon={
        <SvgColor
          width={20}
          src="/assets/images/icons/files.svg"
          color="#067647"
        />
      }
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <DynamicForm
            inputs={[
              {
                type: "text",
                name: "title",
                label: "عنوان الطلب",
                placeholder: "عنوان الطلب",
                required: true,
              },
              {
                type: "asyncSelect",
                name: "workflow_id",
                label: "مسار العمل",
                placeholder: "مسار العمل",
                service: ({ page }) =>
                  getWorkflowsService({ page, filters: { is_active: 1 } }),
                renderLabel: (option) => option.title,
                required: true,
              },
              {
                type: "asyncSelect",
                name: "form_id",
                label: "نموذج الطلب",
                placeholder: "نموذج الطلب",
                service: ({ page }) =>
                  getFormsService({ page, filters: { is_published: 1 } }),
                renderLabel: (option) => option.title,
                required: true,
              },
              {
                type: "asyncSelect",
                name: "department_id",
                label: "الإدارة المسؤولة",
                placeholder: "حدد الإدارة المسؤولة",
                service: getDepartmentsService,
                renderLabel: (option) => option.name,
                required: true,
              },
              {
                type: "text",
                name: "allowed_department_ids",
                label: "الإدارات المسموح لها الاطلاع على الطلب",
                customInput: (
                  <Controller
                    name="allowed_department_ids"
                    control={control}
                    render={({ field }) => (
                      <AsyncAutoComplete
                        {...field}
                        multiple
                        required
                        fetchItems={getDepartmentsService}
                        label="الإدارات المسموح لها الاطلاع على الطلب"
                        placeholder="الإدارات المسموح لها الاطلاع على الطلب"
                        getOptionLabel={(option) => option?.name}
                        getOptionKey={(option) => option?.id}
                        error={!!errors?.allowed_department_ids}
                        helperText={errors?.allowed_department_ids?.message}
                      />
                    )}
                  />
                ),
              },
              {
                type: "select",
                name: "priority",
                label: "الأولوية",
                placeholder: "الأولوية",
                options: enums?.tickets?.priority ?? [],
                required: true,
              },
              {
                type: "number",
                name: "expected_duration",
                label: "مدة إنجاز الطلب (بالأيام)",
                placeholder: "عدد الأيام",
                min: 1,
                required: true,
              },
            ]}
          />

          <Box style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
            {isShow ? (
              ticket?.abilities?.update &&
              onEdit && (
                <Button variant="contained" fullWidth onClick={onEdit}>
                  تعديل
                </Button>
              )
            ) : (
              <Button
                loading={isPending}
                type="submit"
                variant="contained"
                fullWidth
              >
                {isEdit ? "حفظ التعديلات" : "إضافة"}
              </Button>
            )}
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
    </CustomModal>
  );
}
