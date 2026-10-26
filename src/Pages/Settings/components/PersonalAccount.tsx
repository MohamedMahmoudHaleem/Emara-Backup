import CustomInput from "@/Components/CustomInput";
import {
  Box,
  FormControl,
  Grid,
  MenuItem,
  Select,
  SelectChangeEvent,
  Typography,
} from "@mui/material";
import { useState } from "react";

export default function PersonalAccount() {
  const [nationality, setNationality] = useState("");

  const handleChangeNationality = (event: SelectChangeEvent) => {
    setNationality(event.target.value as string);
  };

  const [residence, setResidence] = useState("");
  const handleChangeResidence = (event: SelectChangeEvent) => {
    setResidence(event.target.value as string);
  };
  return (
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
            src={"/assets/images//Image.svg"}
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
          />
        </Grid>
        {/* تاريخ الميلاد */}
        <Grid size={{ md: 12, lg: 6 }}>
          <CustomInput
            fullWidth
            label="    تاريخ الميلاد"
            placeholder="28/05/1990"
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
          <CustomInput
            fullWidth
            label="    رقم الهوية"
            placeholder="1010682415"
          />
        </Grid>

        {/* رقم الجوال */}
        <Grid size={{ md: 12, lg: 6 }}>
          <CustomInput
            fullWidth
            label=" رقم الجوال"
            placeholder="555-123-456"
          />
        </Grid>
      </Grid>
    </>
  );
}
