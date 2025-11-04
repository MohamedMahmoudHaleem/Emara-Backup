import { editMaintenanceRequestService } from "@/services/maintenance";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import CustomModal from "@Components/CustomModal";
import { SvgColor } from "@Components/SvgColor";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Chip, Typography } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { TMaintenanceRequest } from "../maintenance.type";
import MaintenanceRequestForm from "./MaintenanceRequestForm";

const schema = yup.object({
  employee_name: yup.string().max(255, "اسم الموظف طويل جداً").optional(),
  employee_number: yup.string().max(255, "رقم الموظف طويل جداً").optional(),
  job_title: yup.string().max(255, "المسمى الوظيفي طويل جداً").optional(),
  hired_at: yup.date().typeError("تنسيق التاريخ غير صحيح").optional(),
  location: yup.string().max(255, "العنوان طويل جداً").optional(),
  phone: yup.string().max(255, "رقم الهاتف طويل جداً").optional(),
  type: yup
    .string()
    .optional()
    .oneOf(
      [
        "personal_device",
        "earphones",
        "system_update",
        "air_conditioner",
        "windows_and_doors",
        "other",
      ],
      "invalid_type"
    ),
  level: yup.string().optional().oneOf(["urgent", "normal"], "invalid_level"),
  description: yup.string().max(255, "الوصف طويل جداً").optional(),
  attachments: yup
    .array(
      yup
        .mixed()
        .optional()
        .test(
          "file_size_must_be_less_than_2MB",
          "يجب ألا يتجاوز حجم الملف 2 ميجابايت",
          (value: any) => {
            if (!value) return true;
            return value && value.size <= 2 * 1024 * 1024;
          }
        )
    )
    .optional(),
});

type Props = {
  open: {
    open: boolean;
    request?: TMaintenanceRequest | null;
    isEditing?: boolean;
  };
  onClose: () => void;
};

export default function EditMaintenanceRequestModal({ open, onClose }: Props) {
  const queryClient = useQueryClient();
  const toast = useToaster();
  const request = open?.request;

  const [isEditing, setIsEditing] = useState(open?.isEditing);

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      employee_name: request?.employee_name || "",
      employee_number: request?.employee_number || "",
      job_title: request?.job_title || "",
      hired_at: request?.hired_at || undefined,
      location: request?.location || "",
      phone: request?.phone || "",
      type: request?.type?.value || "",
      level: request?.level?.value || "",
      description: request?.description || "",
      attachments: request?.attachments || [],
    },
    disabled: !isEditing,
  });
  const { handleSubmit } = methods;

  const onSubmit = handleSubmit((data) => {
    editMaintenanceRequest.mutate(data);
  });

  const editMaintenanceRequest = useMutation({
    mutationFn: (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return editMaintenanceRequestService({
        sendData: formData,
        id: request?.id || "",
      });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-maintenance"] });
        toast.success({
          title: "تم تحديث الطلب بنجاح",
          msg: "تم تحديث طلب صيانة.",
        });

        onClose();
      } else {
        toast.error(data?.message);
      }
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ ما" });
    },
  });

  return (
    <CustomModal
      open={open?.open}
      onClose={onClose}
      title={"تعديل طلب صيانة"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
      underTitleContent={
        <Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
            <Typography color="#6C737F">
              رقم الطلب: {request?.id || "#4444"}
            </Typography>
            {request?.status && (
              <Chip
                label={request?.status?.label}
                size="small"
                sx={{
                  bgcolor: "#FFF4E5",
                  color: "#F79009",
                  fontSize: "12px",
                  height: "24px",
                  fontWeight: "800",
                }}
              />
            )}
          </Box>
          <Typography color="#6C737F">
            تاريخ الطلب: {request?.created_at?.human}
          </Typography>
        </Box>
      }
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <MaintenanceRequestForm
            onClose={onClose}
            {...(!isEditing
              ? { btnClick: () => setIsEditing(true), btnText: "تعديل" }
              : { btnText: "حفظ التغييرات" })}
          />
        </form>
      </FormProvider>
    </CustomModal>
  );
}
