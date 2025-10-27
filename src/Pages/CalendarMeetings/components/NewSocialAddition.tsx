import {
  Autocomplete,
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
import CustomModal from "../../../Components/CustomModal";
import React, { useState } from "react";
import type { SelectChangeEvent } from "@mui/material/Select";
import StatusChip from "../../../Components/StatusChip";

type Props = { open: boolean; onClose: () => void };

const top100Films = [
  { title: "محمد سالم ", year: 1111 },
  { title: "محمد سالم ", year: 1111 },
  { title: "محمد سالم ", year: 1111 },
  { title: "محمد سالم ", year: 1111 },
];

export default function NewSocialAddition({ open, onClose }: Props) {
  const [leaveType, setLeaveType] = useState("");
  const [receiveSalary, setReceiveSalary] = useState(false);

  const handleChangeLeaveType = (event: SelectChangeEvent) => {
    setLeaveType(event.target.value as string);
  };

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setReceiveSalary(event.target.checked);
  };

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="اضافة اجتماع  جديد"
      icon={<img src="/assets/images/icons/file.svg" alt="" />}
    >
      <Grid container spacing={3} sx={{ py: "1rem" }}>
        <Grid size={{ md: 12, lg: 12 }}>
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
            عنوان الاجتماع
          </Typography>
          <TextField
            fullWidth
            placeholder="اجتماع متابعة المشاريع"
            variant="outlined"
          />
        </Grid>
        <Grid size={{ md: 12, lg: 12 }}>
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
            طريقة عقد الاجتماع{" "}
          </Typography>
          <FormControl fullWidth>
            <Select
              value={leaveType}
              onChange={handleChangeLeaveType}
              displayEmpty
            >
              <MenuItem value="">
                <em style={{ color: "#9e9e9e" }}>اختر طريقة عقد الاجتماع</em>
              </MenuItem>
              <MenuItem value="annual">حضوري</MenuItem>
              <MenuItem value="summer">حضوري</MenuItem>
              <MenuItem value="winter">حضوري</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid size={{ md: 12, lg: 12 }}>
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
            تاريخ الاجتماع
          </Typography>
          <TextField fullWidth placeholder="16/10/2025" variant="outlined" />
        </Grid>

        {/* مدة الإجازة */}
        <Grid size={{ md: 12, lg: 12 }}>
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
            وقت الاجتماع
          </Typography>
          <TextField fullWidth placeholder="11:00AM" variant="outlined" />
        </Grid>

        <Grid size={{ md: 12, lg: 12 }}>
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
            مدة الإجتماع{" "}
          </Typography>
          <FormControl fullWidth>
            <Select
              value={leaveType}
              onChange={handleChangeLeaveType}
              displayEmpty
            >
              <MenuItem value="">
                <em style={{ color: "#9e9e9e" }}>اختر مدة الإجتماع </em>
              </MenuItem>
              <MenuItem value="annual">30 دقيقة</MenuItem>
              <MenuItem value="summer">40 دقيقة</MenuItem>
              <MenuItem value="winter">50 دقيقة</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid size={{ md: 12 }}>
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
            مكان الاجتماع
          </Typography>
          <TextField
            fullWidth
            placeholder="قاعة الاجتماعات - غرفة B-12"
            variant="outlined"
          />
        </Grid>
        <Grid size={{ md: 12, lg: 12 }}>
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
            المشاركون{" "}
          </Typography>
          <FormControl fullWidth>
            <Autocomplete
                       multiple
                       id="tags-outlined"
                       options={top100Films}
                       getOptionLabel={(option) => option.title}
                       defaultValue={[top100Films[0]]}
                       filterSelectedOptions
                       renderInput={(params) => (
                         <TextField {...params} placeholder="Favorites" />
                       )}
                     />
          </FormControl>
        </Grid>

        <Grid size={{ md: 12, lg: 12 }}>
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
            تذكير بالاجتماع{" "}
          </Typography>
          <FormControl fullWidth>
            <Select
              value={leaveType}
              onChange={handleChangeLeaveType}
              displayEmpty
            >
              <MenuItem value="">
                <em style={{ color: "#9e9e9e" }}>اختر تذكير بالاجتماع </em>
              </MenuItem>
              <MenuItem value="annual"> 30 دقيقة</MenuItem>
              <MenuItem value="summer"> 50 دقيقة</MenuItem>
              <MenuItem value="winter">  60 دقيقة</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        {/* سبب الإجازة */}
        <Grid size={{ md: 12 }}>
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
         وصف الاجتماع
          </Typography>
          <TextField
            fullWidth
            placeholder=" وصف الاجتماع "
            multiline
            rows={3}
            variant="outlined"
          />
        </Grid>

        {/* رفع المرفقات */}
        {/* <Grid size={{ md: 12 }}>
          <Box
            sx={{
              border: "1px dashed #D2D6DB",
              borderRadius: "8px",
              p: "1.5rem",
            }}
          >
            <Typography sx={{ fontWeight: 500, mb: ".5rem" }}>
              رفع المرفقات
            </Typography>
            <Typography sx={{ fontSize: "13px", color: "#555", mb: "1rem" }}>
              الحد الأقصى لحجم الملف المسموح به هو 2 ميجابايت، وتشمل الصيغ
              المدعومة .pdf و .png و .jpg
            </Typography>
            <Button
              variant="contained"
              component="label"
              sx={{
                bgcolor: "#101828",
                "&:hover": { bgcolor: "#000" },
                textTransform: "none",
                px: "2rem",
              }}
            >
              تصفح للملفات
              <input type="file" hidden accept=".pdf,.jpg,.png" />
            </Button>
          </Box>
        </Grid>

        <Grid size={{ md: 12 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
            <Box sx={{ width: "50px", height: "50px", borderRadius: "100px" }}>
              {
                <img
                  src="/assets/images/Image.svg"
                  style={{ width: "100%", height: "100%" }}
                  alt=""
                />
              }
            </Box>
            <Box sx={{ textAlign: "center" }}>
              <Typography sx={{ fontWeight: 600, fontSize: "16px" }}>
                سعد ياسر الدوسري
              </Typography>
              <Typography sx={{ fontSize: "13px", color: "#666" }}>
                المدير المباشر
              </Typography>
            </Box>
          </Box>
        </Grid> */}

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
    </CustomModal>
  );
}
