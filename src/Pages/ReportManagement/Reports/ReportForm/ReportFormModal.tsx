import { AsyncAutoComplete } from "@/Components/AsyncAutoComplete";
import CustomModal from "@/Components/CustomModal";
import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import { IFormInput } from "@/Components/DynamicForm/formInput.type";
import { SvgColor } from "@/Components/SvgColor";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import { getDepartmentsOptionsService } from "@/services/department";
import { getOfferingsService } from "@/services/offerings/managerOfferings";
import {
  createReportService,
  editReportService,
  getReportColumnsService,
  showReportService,
} from "@/services/reportManagement/reports";
import { getUsersService } from "@/services/users";
import { TObject } from "@/utils/connection/network";
import {
  DEFAULT_ERROR_MESSAGE,
  getErrorMessage,
} from "@/utils/helpers/getErrorMessage";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import {
  Controller,
  FormProvider,
  Resolver,
  useForm,
  useWatch,
} from "react-hook-form";
import * as yup from "yup";
import { IReport, IReportColumn } from "../report.type";
import CheckboxGroupWithAll from "./CheckboxGroupWithAll";
import EmailsInput from "./EmailsInput";
import { formValuesToBody, reportToFormValues } from "./report.utils";

// the requests statuses to include in the report
const REQUEST_STATUSES = [
  { label: "قيد الانتظار", value: "pending" },
  { label: "قيد المراجعة", value: "in_progress" },
  { label: "مكتمل", value: "approved" },
  { label: "مرفوض", value: "rejected" },
];

const MONTH_DAYS = Array.from({ length: 31 }, (_, index) => ({
  label: `${index + 1}`,
  value: index + 1,
}));

const scheduleSchema = yup.object({
  frequency: yup.string().required("التكرار مطلوب"),
  week_day: yup.string().when("frequency", {
    is: "weekly",
    then: (schema) => schema.required("اليوم مطلوب"),
  }),
  month_day: yup
    .number()
    .transform((value, original) => (original === "" ? undefined : value))
    .when("frequency", {
      is: "monthly",
      then: (schema) => schema.required("التاريخ مطلوب"),
    }),
  time: yup.date().typeError("الساعة مطلوبة").required("الساعة مطلوبة"),
  recipients: yup
    .array(yup.string().email("البريد الإلكتروني غير صالح").required())
    .default([]),
});

const schema = yup.object({
  title: yup
    .string()
    .max(255, "عنوان التقرير طويل جداً")
    .trim()
    .required("عنوان التقرير مطلوب"),
  description: yup.string().max(5000, "وصف التقرير طويل جداً").trim(),
  department_id: yup
    .number()
    .typeError("يجب اختيار الإدارة")
    .required("يجب اختيار الإدارة"),
  beneficiary_ids: yup
    .array(yup.number().required())
    .min(1, "يجب اختيار موظف واحد على الأقل")
    .required("يجب اختيار موظف واحد على الأقل"),
  date_from: yup
    .date()
    .typeError("تاريخ البداية مطلوب")
    .required("تاريخ البداية مطلوب"),
  date_to: yup
    .date()
    .typeError("تاريخ النهاية مطلوب")
    .required("تاريخ النهاية مطلوب")
    .min(yup.ref("date_from"), "تاريخ النهاية يجب أن يكون بعد تاريخ البداية"),
  statuses: yup
    .array(yup.string().required())
    .min(1, "يجب اختيار حالة واحدة على الأقل")
    .required("يجب اختيار حالة واحدة على الأقل"),
  offering_id: yup
    .number()
    .typeError("يجب اختيار الخدمة")
    .required("يجب اختيار الخدمة"),
  columns: yup
    .array(yup.string().required())
    .min(1, "يجب اختيار عمود واحد على الأقل")
    .required("يجب اختيار عمود واحد على الأقل"),
  export_format: yup.string().required("يجب اختيار صيغة التصدير"),
  is_scheduled: yup.boolean().default(false),
  schedule: yup
    .object()
    .when("is_scheduled", ([isScheduled], schema) =>
      isScheduled ? scheduleSchema : schema.optional(),
    ),
});

const defaultValues = {
  beneficiary_ids: [],
  statuses: [],
  columns: [],
  is_scheduled: false,
  schedule: { recipients: [] },
};

const sectionLabel = (label: string, required?: boolean) => (
  <Typography variant="body2" color="text.primary">
    {required && (
      <Typography component="span" color="error" mr={0.5}>
        *
      </Typography>
    )}
    {label}
  </Typography>
);

type TSelectOption = { label: string; value: number };

type Props = {
  open: boolean;
  onClose: () => void;
  /** view / edit mode */
  reportId?: number;
  isView?: boolean;
  /** switches the view mode to edit */
  onEdit?: () => void;
};

export default function ReportFormModal({
  open,
  onClose,
  reportId,
  isView,
  onEdit,
}: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const { enums } = useEnums();
  const isEdit = !!reportId;

  // the schedule shape depends on the toggle, so the yup schema validates it
  const methods = useForm<TObject>({
    resolver: yupResolver(schema) as unknown as Resolver<TObject>,
    defaultValues,
    // must stay boolean, react-hook-form ignores undefined and keeps the form disabled
    disabled: !!isView,
  });
  const {
    control,
    handleSubmit,
    reset,
    setError,
    setValue,
    getValues,
    formState: { errors },
  } = methods;

  const department_id = useWatch({ control, name: "department_id" });
  console.log("====================================");
  console.log(department_id);
  console.log("====================================");

  const { data: report, isFetching } = useQuery<IReport>({
    queryKey: ["show-report", reportId],
    // e.g. no permission on the report
    queryFn: () =>
      showReportService({ id: reportId as number }).catch((err) => {
        toast.error({ msg: getErrorMessage(err) });
        onClose();
        throw err;
      }),
    enabled: open && isEdit,
    retry: false,
  });

  const { data: departmentsOptions } = useQuery<TSelectOption[]>({
    queryKey: ["get-departments-select-options"],
    queryFn: () => getDepartmentsOptionsService(),
    enabled: open,
  });

  // fill the form with the report in view / edit mode, and clear it in create mode
  useEffect(() => {
    if (!open) return;

    if (!isEdit) {
      reset(defaultValues);
      return;
    }

    if (report && departmentsOptions)
      reset(reportToFormValues(report, departmentsOptions));
  }, [open, isEdit, report, departmentsOptions, reset]);

  const [offeringId, isScheduled, frequency] = useWatch({
    control,
    name: ["offering_id", "is_scheduled", "schedule.frequency"],
  });

  // the static columns plus the selected offering form inputs
  const { data: columns } = useQuery<IReportColumn[]>({
    queryKey: ["get-report-columns", offeringId],
    queryFn: () => getReportColumnsService({ offeringId }),
    enabled: open,
  });

  const columnsOptions =
    columns?.map((column) => ({ label: column.label, value: column.key })) ??
    [];

  // drop the selected columns that the new offering doesn't have
  useEffect(() => {
    if (!columns) return;
    const keys = columns.map((column) => column.key);
    const selected: string[] = getValues("columns") ?? [];
    const available = selected.filter((key) => keys.includes(key));
    if (available.length !== selected.length) setValue("columns", available);
  }, [columns, getValues, setValue]);

  const onSubmit = handleSubmit((data) => {
    mutate(data);
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (data: TObject) => {
      const sendData = formValuesToBody(data);

      return reportId
        ? editReportService({ id: reportId, sendData })
        : createReportService({ sendData });
    },
    onSuccess: (data: any) => {
      // create responds with 201
      if (data?.success || [200, 201].includes(data?.code)) {
        queryClient.invalidateQueries({ queryKey: ["get-reports"] });
        if (isEdit)
          queryClient.invalidateQueries({
            queryKey: ["show-report", reportId],
          });
        toast.success({
          title: isEdit ? "تم التعديل بنجاح!" : "تمت الإضافة بنجاح!",
          msg: isEdit ? "تم تعديل بيانات التقرير" : "تم إضافة تقرير جديد",
        });
        reset(defaultValues);
        onClose();
      } else {
        toast.error({ msg: data?.message || DEFAULT_ERROR_MESSAGE });
      }
    },
    onError: (err: any) => {
      handleFormErrors(err, setError);
      toast.error({ msg: getErrorMessage(err) });
    },
  });

  const scheduleInputs: IFormInput[] = isScheduled
    ? [
        {
          type: "select",
          name: "schedule.frequency",
          label: "التكرار",
          placeholder: "حدّد التكرار",
          options: enums?.reports?.frequency ?? [],
          required: true,
        },
        ...(frequency === "weekly"
          ? [
              {
                type: "select" as const,
                name: "schedule.week_day",
                label: "اليوم",
                placeholder: "حدّد اليوم",
                options: enums?.reports?.week_day ?? [],
                required: true,
                size: { xs: 12, md: 6 },
              },
            ]
          : []),
        ...(frequency === "monthly"
          ? [
              {
                type: "select" as const,
                name: "schedule.month_day",
                label: "التاريخ",
                placeholder: "حدّد التاريخ",
                options: MONTH_DAYS,
                required: true,
                size: { xs: 12, md: 6 },
              },
            ]
          : []),
        ...(frequency
          ? [
              {
                type: "time" as const,
                name: "schedule.time",
                label: "الساعة",
                placeholder: "حدّد الساعة",
                required: true,
                size: { xs: 12, md: frequency === "daily" ? 12 : 6 },
              },
            ]
          : []),
        {
          type: "custom",
          name: "schedule.recipients",
          label: "البريد الإلكتروني للمستلمين",
          required: true,
          component: (
            <EmailsInput
              name="schedule.recipients"
              label="البريد الإلكتروني للمستلمين"
              placeholder="أدخل البريد الإلكتروني للمستلمين"
            />
          ),
        },
      ]
    : [];

  const inputs: IFormInput[] = [
    {
      type: "text",
      name: "title",
      label: "عنوان التقرير",
      placeholder: "أدخل عنوان التقرير",
      required: true,
    },
    {
      type: "text",
      name: "description",
      label: "وصف التقرير",
      placeholder: "أدخل وصف التقرير",
      rows: 3,
    },
    {
      type: "select",
      name: "department_id",
      label: "الإدارة",
      placeholder: "حدّد الإدارة",
      options: departmentsOptions ?? [],
      required: true,
    },
    {
      type: "custom",
      name: "beneficiary_ids",
      label: "الموظفون المستفيدون",
      component: (
        <Controller
          name={"beneficiary_ids"}
          control={control}
          render={({ field }) => (
            <AsyncAutoComplete
              {...field}
              required={true}
              fetchItems={({ page, filters }) =>
                getUsersService({ page, me: false, filters })
              }
              label={"الموظفون المستفيدون"}
              getOptionLabel={(option) => option?.name}
              getOptionKey={(option) => option?.id}
              multiple
              placeholder={"حدّد الموظفون المستفيدون"}
              error={!!errors?.beneficiary_ids?.message}
              helperText={errors?.beneficiary_ids?.message as any}
              filters={{ department_id }}
            />
          )}
        />
      ),
    },
    {
      type: "custom",
      name: "date_range_label",
      label: "النطاق الزمني",
      component: sectionLabel("النطاق الزمني", true),
    },
    {
      type: "date",
      name: "date_from",
      label: "من",
      disablePast: false,
      size: { xs: 12, md: 6 },
    },
    {
      type: "date",
      name: "date_to",
      label: "إلى",
      disablePast: false,
      size: { xs: 12, md: 6 },
    },
    {
      type: "custom",
      name: "statuses",
      label: "حالات الطلبات المراد إدراجها",
      component: (
        <CheckboxGroupWithAll
          name="statuses"
          label="حالات الطلبات المراد إدراجها"
          options={REQUEST_STATUSES}
          required
        />
      ),
    },
    {
      type: "asyncSelect",
      name: "offering_id",
      label: "الطلب المراد إدراجه",
      service: ({ page }) => getOfferingsService({ page }),
      renderLabel: (option) => option?.title,
      required: true,
    },
    {
      type: "custom",
      name: "columns",
      label: "الأعمدة المراد إدراجها",
      component: (
        <CheckboxGroupWithAll
          name="columns"
          label="الأعمدة المراد إدراجها"
          options={columnsOptions}
          required
        />
      ),
    },
    {
      type: "radio",
      name: "export_format",
      label: "صيغة تصدير التقرير",
      options: enums?.reports?.export_format ?? [],
      required: true,
    },
    { type: "switch", name: "is_scheduled", label: "جدولة التقرير" },
    ...scheduleInputs,
  ];

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      isLoading={isFetching}
      title={
        isView ? "عرض التقرير" : isEdit ? "تعديل التقرير" : "إضافة تقرير جديد"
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
          <DynamicForm inputs={inputs} />

          <Box style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
            {isView ? (
              report?.abilities?.update &&
              onEdit && (
                <Button
                  key="view-edit-btn"
                  variant="contained"
                  fullWidth
                  onClick={onEdit}
                >
                  تعديل
                </Button>
              )
            ) : (
              <Button
                key="submit-btn"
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
