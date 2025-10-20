import {
  Box,
  FormControl,
  Grid,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import type { SelectChangeEvent } from "@mui/material/Select";
import { useState } from "react";
// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// import { DatePicker } from "@mui/x-date-pickers/DatePicker";
// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import arLocale from 'date-fns/locale/ar-SA';

export default function PersonalData() {
  const [nationality, setNationality] = useState("");
  const [residence, setResidence] = useState("");

  const handleChangeNationality = (event: SelectChangeEvent) => {
    setNationality(event.target.value as string);
  };
  const handleChangeResidence = (event: SelectChangeEvent) => {
    setResidence(event.target.value as string);
  };

  return (
    <>
      <Box>
        <Box sx={{ mt: 2, mb: 2, display: "flex", gap: "1rem" }}>
          <Box
            sx={{
              bgcolor: "bg.secondary",
              width: "40px",
              height: "40px",
              borderRadius: "100px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <img
              style={{ marginTop: ".3rem" }}
              src={`/assets/images/icons/user.svg`}
              alt=""
            />
          </Box>
          <Box>
            <Typography
              component="h4"
              sx={{
                fontWeight: 700,
                fontSize: "18px",
                color: "#161616",
                mb: 1,
              }}
            >
              البيانات الشخصية
            </Typography>
            <Typography sx={{ color: "#384250", fontSize: "14px", mb: 3 }}>
              البيانات الشخصية الخاصة بالموظف
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={3}>
          {/* اسم الموظف */}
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
              اسم الموظف
            </Typography>

            <TextField
              sx={{
                width: "100%",
              }}
              placeholder="خالد الشمري"
              variant="outlined"
            />
          </Grid>
          {/* تاريخ الميلاد */}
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
              تاريخ الميلاد
            </Typography>
            <TextField
              sx={{
                width: "100%",
              }}
              placeholder="28/05/1990"
              variant="outlined"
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
                value={nationality}
                onChange={handleChangeNationality}
                displayEmpty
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
                value={residence}
                onChange={handleChangeResidence}
                displayEmpty
              >
                <MenuItem value="">
                  <em style={{ color: "#9e9e9e" }}>اختر مكان الإقامة</em>
                </MenuItem>
                <MenuItem value={10}> الخبر 1</MenuItem>
                <MenuItem value={20}> الخبر 2</MenuItem>
                <MenuItem value={30}> الخبر 3</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          {/* رقم الهوية */}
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
              رقم الهوية
            </Typography>
            <TextField
              sx={{
                width: "100%",
              }}
              placeholder="1010682415"
              variant="outlined"
            />
          </Grid>
          {/* تاريخ إصدار الهوية */}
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
              تاريخ إصدار الهوية
            </Typography>
            <TextField
              sx={{
                width: "100%",
              }}
              placeholder="28/01/2008"
              variant="outlined"
            />
            {/* <LocalizationProvider
                dateAdapter={AdapterDateFns}
                adapterLocale={arLocale}
              >
                <DatePicker
                  value={issueDate}
                  onChange={(newValue) => setIssueDate(newValue)}
                  format="dd/MM/yyyy"
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      variant: "outlined",
                      placeholder: "28/01/2008",
                    },
                  }}
                />
              </LocalizationProvider> */}
          </Grid>
          {/* رقم الجوال */}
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
              رقم الجوال
            </Typography>
            <TextField
              sx={{
                width: "100%",
              }}
              placeholder="555-123-456"
              variant="outlined"
            />
          </Grid>
        </Grid>
      </Box>
    </>
  );
}
