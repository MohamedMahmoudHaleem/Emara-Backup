import { AsyncAutoComplete } from "@/Components/AsyncAutoComplete";
import CustomInput from "@/Components/CustomInput";
import CustomSelect from "@/Components/CustomSelect";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import { createGreetingCardService } from "@/services/greetingCards";
import { getUsersService } from "@/services/users";
import { TObject } from "@/utils/connection/network";
import useToaster from "@/utils/hooks/useSnackbar";
import CustomModal from "@Components/CustomModal";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Controller, FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";

const schema = yup.object({
  title: yup.string().trim().required("عنوان البطاقة مطلوب"),
  user_ids: yup
    .array()
    .of(yup.number().required())
    .min(1, "يرجى اختيار مستلم واحد على الأقل")
    .required("المستلمون مطلوبون"),
  type: yup.string().trim().required("نوع البطاقة مطلوب"),
  template: yup.string().trim().required("نوع القالب مطلوب"),
  message: yup.string().trim().required("الرسالة مطلوبة"),
  is_public: yup.boolean(),
  is_mailable: yup.boolean(),
});

type Props = { open: boolean; onClose: () => void };

export default function GreetingCardsAdd({ open, onClose }: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const { enums } = useEnums();
  const greetingCardEnum = enums?.greeting_cards ?? [];

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: "",
      user_ids: [],
      type: "",
      template: "",
      message: "",
      is_public: false,
      is_mailable: false,
    },
  });

  const {
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = methods;

  const { mutate, isPending } = useMutation({
    mutationFn: (submitData: TObject) => {
      return createGreetingCardService({ sendData: submitData });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-greeting-cards"] });
        toast.success({
          title: "تم إرسال الطلب بنجاح",
          msg: "تم إنشاء بطاقة تهنئة جديدة.",
        });
        reset();
        onClose();
      } else {
        toast.error({ msg: data?.message || "حدث خطأ غير متوقع" });
      }
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const onSubmit = handleSubmit((data) => {
    mutate(data);
  });
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="إرسال بطاقة تهنئة"
      icon={<img src="/assets/images/icons/gift-card.svg" alt="" />}
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <Grid container spacing={3} sx={{ py: "1rem" }}>
            <Grid size={12}>
              <Typography
                component="label"
                sx={{
                  display: "block",
                  mb: 1,
                  fontSize: "14px",
                  fontWeight: 500,
                  color: "#161616",
                }}
              >
                عنوان البطاقة
              </Typography>
              <Controller
                name="title"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    placeholder="مبروك التكريم"
                    variant="outlined"
                    error={!!errors.title}
                    helperText={errors.title?.message}
                  />
                )}
              />
            </Grid>
            <Grid size={12}>
              <Controller
                name="user_ids"
                control={control}
                render={({ field }) => (
                  <AsyncAutoComplete
                    {...field}
                    label="المُرسل إليه"
                    fetchItems={getUsersService}
                    getOptionLabel={(option: any) => option.name}
                    multiple={true}
                    error={!!errors.user_ids}
                    helperText={errors.user_ids?.message}
                  />
                )}
              />
            </Grid>

            <Grid size={12}>
              <Controller
                name="type"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={!!errors.type}>
                    <CustomSelect
                      label="نوع البطاقة"
                      error={!!errors.type}
                      {...field}
                      options={greetingCardEnum?.type ?? []}
                      displayEmpty
                    />
                  </FormControl>
                )}
              />
            </Grid>

            <Grid size={12}>
              <Controller
                name="template"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={!!errors.template}>
                    <CustomSelect
                      label="نوع القالب"
                      error={!!errors.template}
                      {...field}
                      options={greetingCardEnum?.template ?? []}
                      displayEmpty
                    />
                  </FormControl>
                )}
              />
            </Grid>

            <Grid size={12}>
              <Controller
                name="message"
                control={control}
                render={({ field }) => (
                  <CustomInput
                    label="الرسالة"
                    {...field}
                    fullWidth
                    placeholder="اكتب رسالتك هنا"
                    multiline
                    rows={3}
                    error={!!errors.message}
                    helperText={errors.message?.message}
                  />
                )}
              />
            </Grid>

            <Grid size={12}>
              <Box sx={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
                <Controller
                  name="is_public"
                  control={control}
                  render={({ field }) => (
                    <Checkbox {...field} checked={field.value} />
                  )}
                />
                <Typography sx={{ fontSize: "14px", color: "#161616" }}>
                  جعل البطاقة عامة
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
                <Controller
                  name="is_mailable"
                  control={control}
                  render={({ field }) => (
                    <Checkbox {...field} checked={field.value} />
                  )}
                />
                <Typography sx={{ fontSize: "14px", color: "#161616" }}>
                  إرسال نسخة عبر البريد الإلكتروني
                </Typography>
              </Box>
            </Grid>

            <Grid size={{ md: 12 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "1rem",
                  mt: "1rem",
                }}
              >
                <Button
                  type="submit"
                  variant="contained"
                  sx={{
                    minWidth: "150px",
                    bgcolor: "#007F4E",
                    "&:hover": { bgcolor: "#00673F" },
                    textTransform: "none",
                    width: "100%",
                  }}
                  loading={isPending}
                >
                  إرسال
                </Button>
                <Button
                  variant="outlined"
                  onClick={onClose}
                  sx={{
                    minWidth: "150px",
                    borderColor: "#D0D5DD",
                    color: "#000",
                    fontWeight: 500,
                    textTransform: "none",
                    width: "100%",
                  }}
                >
                  إغلاق
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </FormProvider>
    </CustomModal>
  );
}
