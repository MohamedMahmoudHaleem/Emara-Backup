import {
  editTechnicalSupportRequestService,
  showTechnicalSupportRequestService,
} from "@/services/technicalSupport";
import { IDateTime } from "@/types/dateTime.type";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { formatDateServer } from "@/utils/helpers/formatDateServer";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import CustomModal from "@Components/CustomModal";
import { SvgColor } from "@Components/SvgColor";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Chip, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import TechnicalSupportRequestForm from "./TechnicalSupportRequestForm";

const schema = yup.object({
  employee_name: yup
    .string()
    .trim()
    .max(255, "اسم الموظف طويل جداً")
    .optional(),
  employee_number: yup
    .string()
    .trim()
    .max(255, "رقم الموظف طويل جداً")
    .optional(),
  job_title: yup
    .string()
    .trim()
    .max(255, "المسمى الوظيفي طويل جداً")
    .optional(),
  hired_at: yup
    .date()
    .typeError("التاريخ غير صالح")
    .min(new Date(), "يجب ان يكون التاريخ في المستقبل")
    .optional(),
  location: yup.string().trim().max(255, "العنوان طويل جداً").optional(),
  phone: yup.string().trim().max(255, "رقم الهاتف طويل جداً").optional(),
  type: yup.string().trim().optional(),
  level: yup.string().trim().optional(),
  description: yup.string().trim().max(255, "الوصف طويل جداً").optional(),
  attachments: yup.array(yup.mixed().optional()).optional(),
});

type TTSRequest = {
  id?: number | string;
  status?: { label?: string } | null;
  created_at?: { human?: string } | null;
  employee_name?: string;
  employee_number?: string;
  job_title?: string;
  hired_at?: IDateTime;
  location?: string;
  phone?: string;
  type?: { value?: string; label?: string } | null;
  level?: { value?: string; label?: string } | null;
  description?: string;
  attachments?: any[];
};

type Props = {
  open: {
    open: boolean;
    request?: TTSRequest | null;
    isEditing?: boolean;
    IsView?: boolean;
  };
  onClose: () => void;
  handleViewEditModal: () => void;
};

export default function EditTechnicalSupportRequestModal({
  open,
  onClose,
  handleViewEditModal,
}: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const [isEditing, setIsEditing] = useState(open?.isEditing);

  const { data, isLoading } = useQuery({
    queryFn: () =>
      open?.request?.id &&
      showTechnicalSupportRequestService({ id: String(open?.request?.id) }),
    queryKey: ["show-technical-support-request", open?.request?.id],
    enabled: !!open?.request?.id,
  });
  const request = (data?.data || open?.request) as TTSRequest | null;

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      employee_name: request?.employee_name || "",
      employee_number: request?.employee_number || "",
      job_title: request?.job_title || "",
      hired_at: formatDateServer(request?.hired_at),
      location: request?.location || "",
      phone: request?.phone || "",
      type: request?.type?.value || "",
      level: request?.level?.value || "",
      description: request?.description || "",
      attachments: request?.attachments || [],
    },
    disabled: !isEditing,
  });
  const { handleSubmit, setError } = methods;

  useEffect(() => {
    if (!isLoading && request) {
      methods.reset({
        employee_name: request?.employee_name || "",
        employee_number: request?.employee_number || "",
        job_title: request?.job_title || "",
        hired_at: request?.hired_at?.string
          ? new Date(request?.hired_at?.string)
          : undefined,
        location: request?.location || "",
        phone: request?.phone || "",
        type: request?.type?.value || "",
        level: request?.level?.value || "",
        description: request?.description || "",
        attachments: request?.attachments || [],
      });
    }
  }, [isLoading, request, methods]);

  const { mutate, isPending } = useMutation({
    mutationFn: (submitData: TObject) => {
      const formData = new FormData();
      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return editTechnicalSupportRequestService({
        sendData: formData,
        id: String(request?.id || ""),
      });
    },
    onSuccess: (res) => {
      if (res?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-technical-support"] });
        toast.success({
          title: "تم تحديث الطلب بنجاح",
          msg: "تم تحديث طلب دعم فني.",
        });
        onClose();
      } else {
        toast.error(res?.message);
      }
    },
    onError: (err: any) => {
      handleFormErrors(err, setError);
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const onSubmit = handleSubmit((form) => {
    mutate(form);
  });

  return (
    <CustomModal
      isLoading={isLoading}
      open={open?.open}
      onClose={onClose}
      title={open?.IsView ? "عرض طلب دعم فني" : "تعديل طلب دعم فني"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
      underTitleContent={
        <Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
            <Typography color="#6C737F">رقم الطلب: {request?.id}</Typography>
            {request?.status?.label && (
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
          <TechnicalSupportRequestForm
            isLoading={isPending}
            onClose={onClose}
            {...(!isEditing
              ? {
                  btnClick: () => {
                    setIsEditing(true);
                    handleViewEditModal();
                  },
                  btnText: "تعديل",
                }
              : { btnText: "حفظ التغييرات" })}
          />
        </form>
      </FormProvider>
    </CustomModal>
  );
}
