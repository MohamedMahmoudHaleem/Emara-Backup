import React from "react";

import CustomModal from "@/Components/CustomModal";
import { appendFormData } from "@/utils/helpers/appendFormData";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Box,
  Button,
  FormControl,
  Grid,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Controller, useForm } from "react-hook-form";
import * as yup from "yup";

import { AsyncAutoComplete } from "@/Components/AsyncAutoComplete";
import DateInput from "@/Components/DateInput";
import TimeInput from "@/Components/TimeInput";
import { useEnums } from "@/Contexts/EnumsContext";
import {
  createMeetingsService,
  editMeetingsRequestService,
} from "@/services/meetings";
import { getUsersService } from "@/services/users";

type Props = {
  open: boolean;
  onClose: () => void;
  meetingData?: any; 
};

const schema = yup.object().shape({
  title: yup.string().required("عنوان الاجتماع مطلوب"),
  type: yup.string().required("طريقة الاجتماع مطلوبة"),
  scheduled_date: yup.string().required("تاريخ الاجتماع مطلوب"),
  scheduled_time: yup.string().required("وقت الاجتماع مطلوب"),
  duration: yup.string().required("مدة الاجتماع مطلوبة"),
  location: yup.string().when("type", {
    is: (val: string) => val === "offline" || val === "hybrid",
    then: (schema) => schema.required("مكان الاجتماع مطلوب"),
  }),
  meeting_link: yup.string().when("type", {
    is: (val: string) => val === "online" || val === "hybrid",
    then: (schema) => schema.required("رابط الاجتماع مطلوب"),
  }),
  reminder: yup.string().required("التذكير مطلوب"),
  description: yup.string().required("الوصف مطلوب"),
  user_ids: yup.array().of(yup.number()).min(1, "برجاء اختيار المشاركين"),
});

export default function NewSocialAddition({ open, onClose, meetingData }: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const {
    control,
    handleSubmit,
    reset,
    watch,
    // formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: "",
      type: "",
      scheduled_date: "",
      scheduled_time: "",
      duration: "",
      location: "",
      meeting_link: "",
      reminder: "",
      description: "",
      user_ids: [],
    },
  });

  const selectedType = watch("type");
  const mode = meetingData ? "edit" : "add";

  React.useEffect(() => {
    if (meetingData) {
      reset({
        title: meetingData?.title || "",
        type: meetingData?.type?.value || "",
        scheduled_date: meetingData?.scheduled_date || "",
        scheduled_time: meetingData?.scheduled_time || "",
        duration: meetingData?.duration?.value || "",
        location: meetingData?.location || "",
        meeting_link: meetingData?.meeting_link || "",
        reminder: meetingData?.reminder?.value || "",
        description: meetingData?.description || "",
        user_ids: meetingData?.user_ids || [],
      });
    } else {
      reset({
        title: "",
        type: "",
        scheduled_date: "",
        scheduled_time: "",
        duration: "",
        location: "",
        meeting_link: "",
        reminder: "",
        description: "",
        user_ids: [],
      });
    }
  }, [meetingData, reset, open]);

  const mutation = useMutation({
    mutationFn: (submitData: any) => {
      const formData = new FormData();
      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return mode === "add"
        ? createMeetingsService({ sendData: formData })
        : editMeetingsRequestService({ sendData: formData, id: meetingData.id });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-meetings"] });
        toast.success({
          title: mode === "add" ? "تم الإضافة بنجاح" : "تم التعديل بنجاح",
          msg: mode === "add" ? "تم إنشاء الاجتماع الجديد." : "تم تعديل الاجتماع.",
        });
        reset();
        onClose();
      } else {
        toast.error(data?.message || "حدث خطأ أثناء الإرسال");
      }
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ أثناء الإرسال" });
    },
  });

  const onSubmit = handleSubmit((data) => mutation.mutate(data));



  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={mode === "add" ? "اضافة اجتماع جديد" : "تعديل الاجتماع"}
      icon={<img src="/assets/images/icons/file.svg" alt="" />}
    >
      <form onSubmit={onSubmit}>
       
      </form>
    </CustomModal>
  );
}
