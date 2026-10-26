import CustomInput from "@/Components/CustomInput";
import DateInput from "@/Components/DateInput";
import { TObject } from "@/utils/connection/network";
import { Box, Grid, Typography } from "@mui/material";

type Props = { userData: TObject };

export default function PersonalDataForm({ userData }: Props) {
  return (
    <Box>
      <Box
        sx={{
          justifyContent: "space-between",
          display: "flex",
          alignItems: "center",
        }}
      >
        <Typography
          component="h4"
          sx={{ fontWeight: 700, fontSize: "20px", my: 2 }}
        >
          البيانات الشخصية
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12 }}>
          <CustomInput
            fullWidth
            label="رقم الهوية"
            value={userData?.national_id || ""}
            disabled
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <CustomInput
            fullWidth
            label="اسم الموظف"
            value={userData?.name || ""}
            disabled
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <DateInput
            label="تاريخ الميلاد"
            disabled
            value={
              userData?.birthday?.string
                ? new Date(userData?.birthday?.string)
                : undefined
            }
            sx={{ width: "fullWidth" }}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <CustomInput
            fullWidth
            label="العنوان الوطني للموظف"
            value={userData?.address || ""}
            disabled
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <CustomInput
            fullWidth
            label="رقم الجوال"
            value={userData?.phone || ""}
            disabled
          />
        </Grid>
      </Grid>
    </Box>
  );
}
