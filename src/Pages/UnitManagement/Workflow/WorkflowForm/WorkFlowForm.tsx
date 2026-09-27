import { createWorkflowService } from "@/services/workflow";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button, Grid, Stack, Typography } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import * as yup from "yup";
import WorkflowGraph from "./WorkFlowGraph/WorkflowGraph";
import WorkFlowInputPanel from "./WorkFlowInputPanel";

const schema = yup.object({
  title: yup.string().required("العنوان مطلوب"),

  description: yup.string().required("الوصف مطلوب"),

  is_active: yup.boolean().required("حالة التفعيل مطلوبة"),

  steps: yup
    .array()
    .of(
      yup.object({
        assigned_employee_id: yup
          .number()
          .nullable()
          .typeError("معرّف الموظف يجب أن يكون رقمًا"),

        title: yup.string().required("عنوان الخطوة مطلوب"),
        status: yup.object({
          color: yup
            .string()
            .oneOf(["info", "warning"], "لون حالة الخطوة غير صالح")
            .required("لون حالة الخطوة مطلوب"),
          name: yup.string().required("اسم حالة الخطوة مطلوب"),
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

export default function WorkFlowForm() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const toast = useToaster();

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      steps: [{ title: "" }],
      is_active: false,
    },
  });
  const { handleSubmit, setError } = methods;

  const onSubmit = handleSubmit((data) => {
    mutate(data);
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

      return createWorkflowService({ sendData: formData });
    },
    onSuccess: (data: any) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-workflows"] });

        toast.success({
          title: "تمت الإضافة بنجاح!",
          msg: "تم إضافة المسار الخاص بك",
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
          <Grid size={{ xs: 12, lg: 3 }}>
            <WorkFlowInputPanel />
          </Grid>

          <Grid size={{ xs: 12, lg: 9 }}>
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
                إضافة مسار جديد
              </Typography>

              <Stack direction="row" alignItems="center" gap={3}>
                <Button type="submit" disabled={isPending} variant="contained">
                  إضافة
                </Button>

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
            <WorkflowGraph steps={steps} />
          </Grid>
        </Grid>
      </form>
    </FormProvider>
  );
}
