import { AsyncAutoComplete } from "@/Components/AsyncAutoComplete";
import { getUsersService } from "@/services/users";
import { createGreetingCardService } from "@/services/greetingCards";
import CustomModal from "@Components/CustomModal";
import useToaster from "@/utils/hooks/useSnackbar";
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  Grid,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Controller, FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { TObject } from "@/utils/connection/network";
import { useEnums } from "@/Contexts/EnumsContext";

const schema = yup.object({
  title: yup.string().required("عنوان البطاقة مطلوب"),
  user_ids: yup
    .array()
    .of(yup.number().required())
    .min(1, "يرجى اختيار مستلم واحد على الأقل")
    .required("المستلمون مطلوبون"),
  type: yup.string().required("نوع البطاقة مطلوب"),
  template: yup.string().required("نوع القالب مطلوب"),
  message: yup.string().required("الرسالة مطلوبة"),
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
        queryClient.invalidateQueries({ queryKey: ["greeting-card"] });
        toast.success({
          title: "تم إرسال الطلب بنجاح",
          msg: "تم إنشاء بطاقة تهنئة جديدة.",
        });
        reset();
        onClose();
      } else {
        toast.error({ msg: data?.message || "حدث خطأ ما" });
      }
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ ما" });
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
                    disabled={isPending}
                    error={!!errors.title}
                    helperText={errors.title?.message}
                  />
                )}
              />
            </Grid>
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
                المُرسل إليه
              </Typography>
              <Controller
                name="user_ids"
                control={control}
                render={({ field }) => (
                  <AsyncAutoComplete
                    {...field}
                    fetchItems={getUsersService}
                    getOptionLabel={(option: any) => option.name}
                    multiple={true}
                    isDisabled={isPending}
                    error={!!errors.user_ids}
                    helperText={errors.user_ids?.message}
                  />
                )}
              />
            </Grid>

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
                نوع البطاقة
              </Typography>
              <Controller
                name="type"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={!!errors.type}>
                    <Select {...field} displayEmpty disabled={isPending}>
                      {greetingCardEnum?.type.map((item: any) => (
                        <MenuItem key={item.value} value={item.value}>
                          {item.label}
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.type && (
                      <Typography
                        sx={{ color: "#d32f2f", fontSize: "0.75rem", mt: 0.5 }}
                      >
                        {errors.type.message}
                      </Typography>
                    )}
                  </FormControl>
                )}
              />
            </Grid>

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
                نوع القالب
              </Typography>
              <Controller
                name="template"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={!!errors.template}>
                    <Select {...field} displayEmpty disabled={isPending}>
                      {greetingCardEnum?.template.map((item: any) => (
                        <MenuItem key={item.value} value={item.value}>
                          {item.label}
                        </MenuItem>
                      ))}{" "}
                    </Select>
                    {errors.template && (
                      <Typography
                        sx={{ color: "#d32f2f", fontSize: "0.75rem", mt: 0.5 }}
                      >
                        {errors.template.message}
                      </Typography>
                    )}
                  </FormControl>
                )}
              />
            </Grid>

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
                الرسالة
              </Typography>
              <Controller
                name="message"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    placeholder="اكتب رسالتك هنا"
                    multiline
                    rows={3}
                    variant="outlined"
                    disabled={isPending}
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
                    <Checkbox
                      {...field}
                      checked={field.value}
                      disabled={isPending}
                    />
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
                    <Checkbox
                      {...field}
                      checked={field.value}
                      disabled={isPending}
                    />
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
                  disabled={isPending}
                  sx={{
                    minWidth: "150px",
                    bgcolor: "#007F4E",
                    "&:hover": { bgcolor: "#00673F" },
                    textTransform: "none",
                    width: "100%",
                  }}
                >
                  {isPending ? "جاري الإرسال..." : "إرسال"}
                </Button>
                <Button
                  variant="outlined"
                  onClick={onClose}
                  disabled={isPending}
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
