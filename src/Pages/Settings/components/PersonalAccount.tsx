import CustomInput from "@/Components/CustomInput";
import DateInput from "@/Components/DateInput";
import Loader from "@/Components/Loader";
import { getProfileService } from "@/services/profile";
import {
  Box,
  FormControl,
  Grid,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";

export default function PersonalAccount() {
  const { data: userData, isPending } = useQuery({
    queryKey: ["get-personal-data"],
    queryFn: async () => {
      const res = await getProfileService();
      return res?.data || {};
    },
  });

  return (
    <>
      {isPending ? (
        <Loader />
      ) : (
        <>
          <Box sx={{ my: "1.4rem" }}>
            <Box
              sx={{
                width: "150px",
                height: "150px",
                borderRadius: "100px",
                border: "solid 4px #D2D6DB",
                overflow: "hidden",
                p: ".1rem",
              }}
            >
              <img
                src={userData?.avatar?.url}
                alt="Employee"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </Box>
          </Box>

          <Grid container spacing={3}>
            {/* اسم الموظف */}
            <Grid size={{ md: 12, lg: 6 }}>
              <CustomInput
                fullWidth
                label=" اسم الموظف"
                placeholder="خالد الشمري"
                value={userData?.name || ""}
              />
            </Grid>
            {/* تاريخ الميلاد */}
            <Grid size={{ md: 12, lg: 6 }}>
              <DateInput
                label="تاريخ الميلاد"
                value={
                  userData?.birthday?.string
                    ? new Date(userData?.birthday?.string)
                    : undefined
                }
                disabled
              />
            </Grid>
            {/* الجنسية */}
            <Grid size={{ md: 12, lg: 6 }}>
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
                الجنسية
              </Typography>
              <FormControl fullWidth>
                <Select
                  id="nationality-select"
                  displayEmpty
                  disabled
                  defaultValue={"10"}
                >
                  <MenuItem value="">
                    <em style={{ color: "#9e9e9e" }}>اختر المملكة</em>
                  </MenuItem>
                  <MenuItem value={10}>المملكة العربية </MenuItem>
                  <MenuItem value={20}>المملكة العربية السعودية 2</MenuItem>
                  <MenuItem value={30}>المملكة العربية السعودية 3</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            {/* مكان الإقامة */}
            <Grid size={{ md: 12, lg: 6 }}>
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
                مكان الإقامة
              </Typography>
              <FormControl fullWidth>
                <Select
                  id="residence-select"
                  displayEmpty
                  disabled
                  defaultValue={10}
                >
                  <MenuItem value="">
                    <em style={{ color: "#9e9e9e" }}>اختر مكان الإقامة</em>
                  </MenuItem>
                  <MenuItem value={10}> الخبر </MenuItem>
                  <MenuItem value={20}> الخبر 2</MenuItem>
                  <MenuItem value={30}> الخبر 3</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            {/* رقم الهوية */}
            <Grid size={{ md: 12, lg: 6 }}>
              <CustomInput
                fullWidth
                label="رقم الهوية"
                placeholder="1010682415"
                value={userData?.national_id || ""}
              />
            </Grid>

            {/* رقم الجوال */}
            <Grid size={{ md: 12, lg: 6 }}>
              <CustomInput
                fullWidth
                label=" رقم الجوال"
                placeholder="555-123-456"
                value={userData?.phone || ""}
              />
            </Grid>
          </Grid>
        </>
      )}
    </>
  );
}
