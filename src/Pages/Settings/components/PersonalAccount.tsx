import { SvgColor } from "@/Components/SvgColor";
import {
  Box,
  Button,
  FormControl,
  Grid,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function PersonalAccount() {
  const [image, setImage] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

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
      <Box
        sx={{
          justifyContent: "space-between",
          display: "flex",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: ".5rem",
            my: "1.4rem",
          }}
        >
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
              src={image || "/assets/images//Image.svg"} // الصورة الافتراضية
              alt="Employee"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </Box>
          <Box>
            <Typography
              component="h3"
              sx={{ fontWeight: "700", fontSize: "18px", color: "#161616" }}
            >
              الصورة الشخصية
            </Typography>
            <Typography
              sx={{ color: "#384250", fontSize: "14px", py: ".2rem" }}
            >
              قم بتحديث الصورة الشخصية الخاصة بك JPG أو PNG، بحد أقصى 2MB
            </Typography>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: ".4rem",
                mt: ".5rem",
              }}
            >
              <label htmlFor="upload-image">
                <input
                  accept="image/*"
                  id="upload-image"
                  type="file"
                  style={{ display: "none" }}
                  onChange={handleImageChange}
                />
                <Typography
                  component="span"
                  sx={{
                    cursor: "pointer",
                    color: "#161616",
                    fontSize: "16px",
                    py: ".2rem",
                    fontWeight: "500",
                    display: "flex",
                    alignItems: "center",
                    gap: ".5rem",
                    bgcolor: "#F3F4F6",
                    borderRadius: "4px",
                    padding: "16px",
                    width: "max-content",
                    height: "40px",
                    "&:hover": {
                      bgcolor: "#e5e7eb",
                    },
                  }}
                >
                  <SvgColor
                    src="/assets/images/icons/Upload2.svg"
                    width={20}
                    color="black"
                  />
                  رفع صورة جديدة
                </Typography>
              </label>
              <Button
                sx={{
                  border: "solid 1px #D2D6DB",
                  borderRadius: "4px",
                  padding: "16px",
                  height: "40px",
                  width: "40px",
                  minWidth: "40px",
                }}
              >
                <SvgColor
                  src="/assets/images/icons/delete.svg"
                  width={20}
                  color="black"
                />
              </Button>
            </Box>
          </Box>
        </Box>
        <Link
          style={{
            background: "#1B8354",
            color: "#fff",
            textDecoration: "none",
            fontWeight: "500",
            display: "flex",
            alignItems: "center",
            gap: ".5rem",
            borderRadius: "4px",
            padding: "10px 16px",
          }}
          to="/"
        >
          <img
            style={{ marginTop: ".3rem" }}
            src={`/assets/images/icons/pen.svg`}
            alt=""
            width={16}
          />{" "}
          تحديث البيانات
        </Link>
      </Box>
      {/* =========================================== */}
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

        <Grid size={{ md: 12 }}>
          <Grid size={{ md: 4 }}>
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
              حفظ التغييرات
            </Button>
            <Button
              variant="outlined"
              sx={{
                minWidth: "150px",
                borderColor: "#D0D5DD",
                color: "#000",
                fontWeight: 500,
                textTransform: "none",
                width: "100%",
              }}
            >
              إلغاء
            </Button>
          </Box>
        </Grid>
        </Grid>
      </Grid>
    </>
  );
}
