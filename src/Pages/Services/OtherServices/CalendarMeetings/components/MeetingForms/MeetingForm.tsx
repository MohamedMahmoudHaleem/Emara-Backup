import { AsyncAutoComplete } from "@/Components/AsyncAutoComplete";
import CustomInput from "@/Components/CustomInput";
import CustomSelect from "@/Components/CustomSelect";
import DateInput from "@/Components/DateInput";
import TimeInput from "@/Components/TimeInput";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import { getUsersService } from "@/services/users";
import { Box, Button, FormControl, Grid } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";

type Props = {
  onClose: () => void;
  btnClick?: () => void;
  btnText?: string;
  isLoading: boolean;
};

const duration = [
  { label: "30 دقيقة", value: "30" },
  { label: "ساعة", value: "60" },
  { label: "ساعة و30 دقيقة", value: "90" },
  { label: "ساعتان", value: "120" },
  { label: "3 ساعات", value: "180" },
];

export default function MeetingForm({
  onClose,
  btnClick,
  btnText = "إرسال",
  isLoading,
}: Props) {
  const {
    enums: {
      meetings: { type },
    },
  } = useEnums();

  const { control, watch } = useFormContext();

  const selectedType = watch("type");

  return (
    <>
      <Grid container spacing={3} sx={{ py: "1rem" }}>
        <Grid size={{ md: 12 }}>
          <Controller
            name="title"
            control={control}
            render={({ field }) => (
              <CustomInput
                required
                {...field}
                label="عنوان الاجتماع"
                fullWidth
                placeholder="اجتماع متابعة المشاريع"
              />
            )}
          />
        </Grid>

        <Grid size={{ md: 12 }}>
          <Controller
            name="type"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth>
                <CustomSelect
                  {...field}
                  required
                  label="طريقة عقد الاجتماع"
                  displayEmpty
                  options={type}
                  placeholder="اختر طريقة الاجتماع"
                />
              </FormControl>
            )}
          />
        </Grid>

        <Grid size={{ md: 12 }}>
          <Controller
            name="scheduled_at.date"
            control={control}
            render={({ field }) => (
              <DateInput {...field} label="تاريخ الاجتماع" required />
            )}
          />
        </Grid>

        <Grid size={{ md: 12 }}>
          <Controller
            name="scheduled_at.time"
            control={control}
            render={({ field }) => (
              <TimeInput
                {...field}
                label="وقت الاجتماع"
                required
                placeholder="وقت الاجتماع"
              />
            )}
          />
        </Grid>

        <Grid size={{ md: 12 }}>
          <Controller
            name="duration"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth>
                <CustomSelect
                  {...field}
                  displayEmpty
                  required
                  options={duration}
                  placeholder="اختر المدة"
                  label="مدة الاجتماع"
                />
              </FormControl>
            )}
          />
        </Grid>

        {(selectedType === "offline" || selectedType === "hybrid") && (
          <Grid size={{ md: 12 }}>
            <Controller
              name="location"
              control={control}
              render={({ field }) => (
                <CustomInput
                  {...field}
                  required
                  fullWidth
                  placeholder="قاعة الاجتماعات - غرفة B-12"
                  label="مكان الاجتماع"
                />
              )}
            />
          </Grid>
        )}

        {(selectedType === "online" || selectedType === "hybrid") && (
          <Grid size={{ md: 12 }}>
            <Controller
              name="meeting_link"
              control={control}
              render={({ field }) => (
                <CustomInput
                  {...field}
                  required
                  fullWidth
                  placeholder="https://meeting-link.com"
                  label="رابط الاجتماع"
                />
              )}
            />
          </Grid>
        )}

        <Grid size={{ md: 12 }}>
          <Controller
            name="user_ids"
            control={control}
            render={({ field }) => (
              <AsyncAutoComplete
                {...field}
                required
                fetchItems={getUsersService}
                label="المشاركون "
                getOptionLabel={(option) => option?.name}
                getOptionKey={(option) => option?.id}
                multiple
                placeholder="اختر المشاركين"
              />
            )}
          />
        </Grid>

        <Grid size={{ md: 12 }}>
          <Controller
            name="reminder"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth>
                <CustomSelect
                  {...field}
                  displayEmpty
                  options={duration}
                  placeholder="اختر وقت التذكير"
                  label="تذكير بالاجتماع"
                />
              </FormControl>
            )}
          />
        </Grid>

        <Grid size={{ md: 12 }}>
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <CustomInput
                {...field}
                fullWidth
                multiline
                rows={3}
                placeholder="هذا النص هو مثال لوصف الاجتماع..."
                label="وصف الاجتماع"
              />
            )}
          />
        </Grid>
      </Grid>
      <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
        {btnClick ? (
          <Button
            type="button"
            variant="contained"
            fullWidth
            onClick={btnClick}
            key="btn"
          >
            {btnText}
          </Button>
        ) : (
          <Button
            loading={isLoading}
            type="submit"
            variant="contained"
            fullWidth
          >
            {btnText}
          </Button>
        )}
        {onClose && (
          <Button
            disabled={isLoading}
            onClick={onClose}
            variant="outlined"
            fullWidth
          >
            إغلاق
          </Button>
        )}
      </Box>
    </>
  );
}
