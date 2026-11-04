import { AsyncAutoComplete } from "@/Components/AsyncAutoComplete";
import CustomModal from "@/Components/CustomModal";
import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import { SvgColor } from "@/Components/SvgColor";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import { getDepartmentsOptionsService } from "@/services/department";
import { getFormsOptionsService } from "@/services/form";
import {
  createOfferingService,
  editOfferingService,
  showOfferingService,
} from "@/services/offerings/managerOfferings";
import { getWorkflowsOptionsService } from "@/services/workflow";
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
import { IOffering } from "../offering.type";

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
    .max(31536000, "مدة انجاز الطلب طويلة جداً")
    .required("مدة إنجاز الطلب مطلوبة"),
  is_active: yup.boolean().required(),
});

type OfferingFormValues = yup.InferType<typeof schema>;

const defaultValues: Partial<OfferingFormValues> = {
  is_active: true,
  allowed_department_ids: [],
};

type TSelectOption = { label: string; value: number };

// shared by the department select and the allowed departments autocomplete
const departmentsOptionsQuery = {
  queryKey: ["get-departments-select-options"],
  queryFn: (): Promise<TSelectOption[]> => getDepartmentsOptionsService(),
};

type Props = {
  open: boolean;
  onClose: () => void;
  offeringId?: number;
  isShow?: boolean;
  onEdit?: () => void;
};

export default function OfferingFormModal({
  open,
  onClose,
  offeringId,
  isShow,
  onEdit,
}: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const { enums } = useEnums();
  const isEdit = !!offeringId;

  const methods = useForm<OfferingFormValues>({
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

  const { data: offering, isFetching } = useQuery<IOffering>({
    queryFn: () => showOfferingService({ id: offeringId as number }),
    queryKey: ["show-offering", offeringId],
    enabled: open && isEdit,
  });

  const { data: workflowsOptions } = useQuery<TSelectOption[]>({
    queryFn: () => getWorkflowsOptionsService({ filters: { is_active: 1 } }),
    queryKey: ["get-workflows-select-options"],
    enabled: open,
  });

  const { data: formsOptions } = useQuery<TSelectOption[]>({
    queryFn: () => getFormsOptionsService({ filters: { is_published: 1 } }),
    queryKey: ["get-forms-select-options"],
    enabled: open,
  });

  const { data: departmentsOptions } = useQuery({
    ...departmentsOptionsQuery,
    enabled: open,
  });

  // fill the form with the offering in show/edit mode, and clear it in create mode
  useEffect(() => {
    if (!open) return;

    if (!isEdit) {
      reset(defaultValues);
      return;
    }

    if (!offering) return;

    reset({
      title: offering.title,
      workflow_id: offering.workflow?.id,
      form_id: offering.form?.id,
      department_id: offering.department?.id,
      allowed_department_ids:
        offering.allowed_departments?.map((department) => department.id) ?? [],
      priority: offering.priority?.value,
      expected_duration: offering.expected_duration,
      is_active: !!offering.is_active,
    });
  }, [open, isEdit, offering, reset]);

  const onSubmit = handleSubmit((data) => {
    mutate(data);
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return offeringId
        ? editOfferingService({ sendData: formData, id: offeringId })
        : createOfferingService({ sendData: formData });
    },
    onSuccess: (data: any) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-offerings"] });
        if (isEdit)
          queryClient.invalidateQueries({
            queryKey: ["show-offering", offeringId],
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
      title={isShow ? "عرض الطلب" : isEdit ? "تعديل الطلب" : "إضافة طلب جديد"}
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
                type: "select",
                name: "workflow_id",
                label: "مسار العمل",
                placeholder: "مسار العمل",
                options: workflowsOptions ?? [],
                required: true,
              },
              {
                type: "select",
                name: "form_id",
                label: "نموذج الطلب",
                placeholder: "نموذج الطلب",
                options: formsOptions ?? [],
                required: true,
              },
              {
                type: "select",
                name: "department_id",
                label: "الإدارة المسؤولة",
                placeholder: "حدد الإدارة المسؤولة",
                options: departmentsOptions ?? [],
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
                        allowAll
                        multiple
                        required
                        fetchItems={async () => {
                          const options = await queryClient.ensureQueryData(
                            departmentsOptionsQuery,
                          );
                          return {
                            data: options.map(({ value, label }) => ({
                              id: value,
                              label,
                            })),
                            meta: { current_page: 1, next_page: null },
                          };
                        }}
                        label="الإدارات المسموح لها الاطلاع على الطلب"
                        placeholder="الإدارات المسموح لها الاطلاع على الطلب"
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
                options: enums?.offerings?.priority ?? [],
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
              offering?.abilities?.update &&
              onEdit && (
                <Button key="edit-state-btn" variant="contained" fullWidth onClick={onEdit}>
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
