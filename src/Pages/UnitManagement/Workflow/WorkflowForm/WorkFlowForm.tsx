import {
  createWorkflowService,
  editWorkflowService,
} from "@/services/workflow";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button, Grid, Stack, Typography } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router-dom";
import * as yup from "yup";
import { IWorkflow } from "../workflow.type";
import WorkflowGraph from "./WorkFlowGraph/WorkflowGraph";
import WorkFlowInputPanel from "./WorkFlowInputPanel";

const schema = yup.object({
  title: yup.string().max(255, "النص طويل جداً").required("العنوان مطلوب"),

  description: yup.string().max(5000, "النص طويل جداً").required("الوصف مطلوب"),

  is_active: yup.boolean().required("حالة التفعيل مطلوبة"),

  steps: yup
    .array()
    .of(
      yup.object({
        assigned_employee_id: yup
          .number()
          .nullable()
          .typeError("معرّف الموظف يجب أن يكون رقمًا"),

        title: yup
          .string()
          .max(255, "النص طويل جداً")
          .required("عنوان الخطوة مطلوب"),
        status: yup.object({
          color: yup.string().required("لون حالة الخطوة مطلوب"),
          name: yup
            .string()
            .max(255, "النص طويل جداً")
            .required("اسم حالة الخطوة مطلوب"),
        }),

        assigned_to: yup
          .array()
          .of(yup.string().required("قيمة التعيين مطلوبة"))
          .min(1, "يجب اختيار جهة تعيين واحدة على الأقل")
          .required("جهة التعيين مطلوبة"),
      }),
    )
    .min(1, "يجب إضافة خطوة واحدة على الأقل")
    .required("الخطوات مطلوبة"),
});

type Props = {
  workflow?: IWorkflow;
  isEdit?: boolean;
  isShow?: boolean;
};

export default function WorkFlowForm({ workflow, isEdit, isShow }: Props) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const toast = useToaster();
  const [, setSearchParams] = useSearchParams();

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: workflow?.title,
      description: workflow?.description,
      is_active: workflow?.is_active,
      steps: workflow?.steps?.length
        ? workflow.steps.map((step) => ({
            id: step.id,
            title: step.title,
            status: {
              name: step.status?.name,
              color: step.status?.color?.value,
            },
            assigned_to: step.assigned_to?.map((option) => option.value),
            assigned_employee_id: step.assigned_employee?.id,
          }))
        : [{ title: "" }],
    },
    disabled: isShow,
  });

  const { handleSubmit, setError } = methods;

  const onSubmit = handleSubmit((data) => {
    mutate({
      ...data,
      steps: data.steps.map(({ id, ...step }: TObject, index) => ({
        ...(id ? { id } : {}),
        ...step,
        order: index + 1,
      })),
    });
  });

  const title = useWatch({
    control: methods.control,
    name: "title",
  });

  const description = useWatch({
    control: methods.control,
    name: "description",
  });

  const steps = useWatch({
    control: methods.control,
    name: "steps",
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return isEdit && workflow?.id
        ? editWorkflowService({ sendData: formData, id: workflow.id })
        : createWorkflowService({ sendData: formData });
    },
    onSuccess: (data: any) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-workflows"] });
        queryClient.invalidateQueries({
          queryKey: ["show-workflow", workflow?.id],
        });

        toast.success({
          title: isEdit ? "تم التعديل بنجاح!" : "تمت الإضافة بنجاح!",
          msg: isEdit ? "تم تعديل المسار الخاص بك" : "تم إضافة المسار الخاص بك",
        });
        navigate(-1);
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
    <FormProvider {...methods}>
      <form onSubmit={onSubmit}>
        <Grid container spacing={2.5}>
          {!isShow && (
            <Grid size={{ xs: 12, lg: 3 }}>
              <WorkFlowInputPanel isEdit={isEdit} />
            </Grid>
          )}

          <Grid size={{ xs: 12, lg: isShow ? 12 : 9 }}>
            <Box
              sx={{
                backgroundColor: "#fff",
                borderRadius: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                p: 2,
              }}
            >
              <Typography fontWeight={700} fontSize={"20px"}>
                {isEdit
                  ? isShow
                    ? "عرض المسار"
                    : "تعديل المسار"
                  : "إضافة مسار جديد"}
              </Typography>

              <Stack direction="row" alignItems="center" gap={3}>
                {isShow ? (
                  <Button
                    variant="contained"
                    onClick={() => setSearchParams({ edit: "true" })}
                  >
                    تعديل
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={isPending}
                    variant="contained"
                  >
                    {isEdit ? "حفظ التعديلات" : "إضافة"}
                  </Button>
                )}

                <Button
                  disabled={isPending}
                  variant="outlined"
                  onClick={() => navigate(-1)}
                >
                  تراجع
                </Button>
              </Stack>
            </Box>

            <Box
              sx={{
                mt: 2.5,
                backgroundColor: "#fff",
                borderRadius: "16px",
                p: 2,
              }}
            >
              <Typography fontWeight={700} fontSize={"20px"} mb={1}>
                {title ?? "عنوان المسار"}
              </Typography>

              <Typography>{description ?? "وصف المسار"}</Typography>
            </Box>
            <WorkflowGraph steps={steps as any} />
          </Grid>
        </Grid>
      </form>
    </FormProvider>
  );
}
