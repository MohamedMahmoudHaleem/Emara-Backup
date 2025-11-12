import CustomModal from "@/Components/CustomModal";
import { appendFormData } from "@/utils/helpers/appendFormData";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Autocomplete,
  Box,
  Button,
  FormControl,
  Grid,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm, Controller } from "react-hook-form";
import * as yup from "yup";
import {
  createMeetingsService,
  getUsersMeetingsService,
} from "@/services/meetings";
import DateInput from "@/Components/DateInput";
import { useEnums } from "@/Contexts/EnumsContext";

type Props = { open: boolean; onClose: () => void };

const schema = yup.object().shape({
  title: yup.string().required("عنوان الاجتماع مطلوب"),
  type: yup.string().required("طريقة الاجتماع مطلوبة"),
  scheduled_date: yup.string().required("تاريخ الاجتماع مطلوب"),
  scheduled_time: yup.string().required("وقت الاجتماع مطلوب"),
  duration: yup.string().required("مدة الاجتماع مطلوبة"),
  location: yup.string().when("type", {
    is: (val: string) => val === "offline" || val === "hybrid",
    then: (schema) => schema.required("مكان الاجتماع مطلوب"),
    otherwise: (schema) => schema.notRequired(),
  }),
  meeting_link: yup.string().when("type", {
    is: (val: string) => val === "online" || val === "hybrid",
    then: (schema) => schema.required("رابط الاجتماع مطلوب"),
    otherwise: (schema) => schema.notRequired(),
  }),
  reminder: yup.string().required("التذكير مطلوب"),
  description: yup.string().required("الوصف مطلوب"),
  user_ids: yup.array().of(yup.number()).min(1, "برجاء اختيار المشاركين"),
});

export default function NewSocialAddition({ open, onClose }: Props) {
  const { data, isLoading } = useQuery({
    queryFn: async () => getUsersMeetingsService(),
    queryKey: ["get-Users-meetings"],
  });

  console.log("data....", data.data);

  const usersMock = data?.data;

  const enums = useEnums();
  const toast = useToaster();
  const queryClient = useQueryClient();

  const { control, handleSubmit, reset, watch } = useForm({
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

  const selectedType = watch("type"); // 👈 نتابع القيمة المختارة من النوع

  const addMeeting = useMutation({
    mutationFn: (submitData: any) => {
      const formData = new FormData();
      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });
      return createMeetingsService({ sendData: formData });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-meetings"] });
        toast.success({ title: "تم بنجاح", msg: "تم إنشاء الاجتماع الجديد." });
        reset();
        onClose();
      } else {
        toast.error(data?.message || "حدث خطأ أثناء إنشاء الاجتماع");
      }
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ أثناء الإرسال" });
    },
  });

  const onSubmit = handleSubmit((data) => {
    addMeeting.mutate(data);
  });

  const meetingEnums = enums?.enums?.meetings;
  const meetingTypes = meetingEnums?.type || [];
  const meetingDurations = meetingEnums?.duration || [];
  const meetingReminders = meetingEnums?.reminder || [];

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="اضافة اجتماع جديد"
      icon={<img src="/assets/images/icons/file.svg" alt="" />}
    >
      <form onSubmit={onSubmit}>
        <Grid container spacing={3} sx={{ py: "1rem" }}>
          {/* عنوان الاجتماع */}
          <Grid size={{ md: 12 }}>
            <Typography sx={{ mb: 1, fontSize: "14px", fontWeight: 500 }}>
              عنوان الاجتماع
            </Typography>
            <Controller
              name="title"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  placeholder="اجتماع متابعة المشاريع"
                />
              )}
            />
          </Grid>

          {/* طريقة الاجتماع */}
          <Grid size={{ md: 12 }}>
            <Typography sx={{ mb: 1, fontSize: "14px", fontWeight: 500 }}>
              طريقة عقد الاجتماع
            </Typography>
            <Controller
              name="type"
              control={control}
              render={({ field }) => (
                <FormControl fullWidth>
                  <Select {...field} displayEmpty>
                    <MenuItem value="">
                      <em style={{ color: "#9e9e9e" }}>اختر طريقة الاجتماع</em>
                    </MenuItem>
                    {meetingTypes.map((option: any) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              )}
            />
          </Grid>

          {/* التاريخ */}
          <Grid size={{ md: 12 }}>
            <Controller
              name="scheduled_date"
              control={control}
              render={({ field }) => (
                <DateInput {...field} label="تاريخ الاجتماع" />
              )}
            />
          </Grid>

          {/* الوقت */}
          <Grid size={{ md: 12 }}>
            <Typography sx={{ mb: 1, fontSize: "14px", fontWeight: 500 }}>
              وقت الاجتماع
            </Typography>
            <Controller
              name="scheduled_time"
              control={control}
              render={({ field }) => (
                <TextField {...field} fullWidth placeholder="11:00AM" />
              )}
            />
          </Grid>

          {/* المدة */}
          <Grid size={{ md: 12 }}>
            <Typography sx={{ mb: 1, fontSize: "14px", fontWeight: 500 }}>
              مدة الاجتماع
            </Typography>
            <Controller
              name="duration"
              control={control}
              render={({ field }) => (
                <FormControl fullWidth>
                  <Select {...field} displayEmpty>
                    <MenuItem value="">
                      <em style={{ color: "#9e9e9e" }}>اختر المدة</em>
                    </MenuItem>
                    {meetingDurations.map((option: any) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              )}
            />
          </Grid>

          {/* مكان الاجتماع */}
          {(selectedType === "offline" || selectedType === "hybrid") && (
            <Grid size={{ md: 12 }}>
              <Typography sx={{ mb: 1, fontSize: "14px", fontWeight: 500 }}>
                مكان الاجتماع
              </Typography>
              <Controller
                name="location"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    placeholder="قاعة الاجتماعات - غرفة B-12"
                  />
                )}
              />
            </Grid>
          )}

          {/* رابط الاجتماع */}
          {(selectedType === "online" || selectedType === "hybrid") && (
            <Grid size={{ md: 12 }}>
              <Typography sx={{ mb: 1, fontSize: "14px", fontWeight: 500 }}>
                رابط الاجتماع
              </Typography>
              <Controller
                name="meeting_link"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    placeholder="https://meeting-link.com"
                  />
                )}
              />
            </Grid>
          )}

          {/* المشاركون */}
          <Grid size={{ md: 12 }}>
            <Typography sx={{ mb: 1, fontSize: "14px", fontWeight: 500 }}>
              المشاركون
            </Typography>
            <Controller
              name="user_ids"
              control={control}
              render={({ field }) => (
                <Autocomplete
                  multiple
                  options={usersMock}
                  getOptionLabel={(option) => option.name}
                  onChange={(_, value) =>
                    field.onChange(value.map((v) => v.id))
                  }
                  renderInput={(params) => (
                    <TextField {...params} placeholder="اختر المشاركين" />
                  )}
                />
              )}
            />
            {/* <Controller
            name="assigned_to_id"
            control={control}
            render={({ field }) => (
              <AsyncAutoComplete
                {...field}
                fetchItems={getUsersService}
                label="المسؤول عن المهمة"
                getOptionLabel={(option) => option?.name}
                getOptionKey={(option) => option?.id}
                multiple
              />
            )}
          /> */}
          </Grid>

          {/* التذكير */}
          <Grid size={{ md: 12 }}>
            <Typography sx={{ mb: 1, fontSize: "14px", fontWeight: 500 }}>
              تذكير بالاجتماع
            </Typography>
            <Controller
              name="reminder"
              control={control}
              render={({ field }) => (
                <FormControl fullWidth>
                  <Select {...field} displayEmpty>
                    <MenuItem value="">
                      <em style={{ color: "#9e9e9e" }}>اختر وقت التذكير</em>
                    </MenuItem>
                    {meetingReminders.map((option: any) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              )}
            />
          </Grid>

          {/* الوصف */}
          <Grid size={{ md: 12 }}>
            <Typography sx={{ mb: 1, fontSize: "14px", fontWeight: 500 }}>
              وصف الاجتماع
            </Typography>
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  multiline
                  rows={3}
                  placeholder="هذا النص هو مثال لوصف الاجتماع..."
                />
              )}
            />
          </Grid>

          {/* الأزرار */}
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
                variant="contained"
                sx={{
                  minWidth: "150px",
                  bgcolor: "#007F4E",
                  "&:hover": { bgcolor: "#00673F" },
                  textTransform: "none",
                  width: "100%",
                }}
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
    </CustomModal>
  );
}
