import { AsyncAutoComplete } from "@/Components/AsyncAutoComplete";
import DateInput from "@/Components/DateInput";
import TimeInput from "@/Components/TimeInput";
import { useEnums } from "@/Contexts/EnumsContext";
import { getUsersService } from "@/services/users";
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
import { Controller } from "react-hook-form";

type Props = { onClose: () => void };

export default function MeetingForm({ onClose }: Props) {
  const {
    enums: {
      meetings: { type, duration, reminder },
    },
  } = useEnums();

  return (
    <>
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

        {/* طريقة عقد الاجتماع */}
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
          <Controller
            name="scheduled_time"
            control={control}
            render={({ field }) => (
              <TimeInput
                {...field}
                label="وقت الاجتماع"
                required
                placeholder="11:00AM"
              />
            )}
          />
        </Grid>

        {/* مدة الاجتماع */}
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
          <Controller
            name="user_ids"
            control={control}
            render={({ field }) => (
              <AsyncAutoComplete
                {...field}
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

        {/* أزرار الإرسال والإغلاق */}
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
            >
              {mode === "add" ? "إضافة" : "تعديل"}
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
    </>
  );
}
