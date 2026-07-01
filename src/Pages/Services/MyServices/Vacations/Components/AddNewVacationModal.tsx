import CustomCheckbox from "@/Components/CustomCheckbox";
import CustomModal from "@Components/CustomModal";
import StatusChip from "@Components/StatusChip";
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
import type { SelectChangeEvent } from "@mui/material/Select";
import React, { useState } from "react";

type Props = { open: boolean; onClose: () => void };

export default function AddNewVacationModal({ open, onClose }: Props) {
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
      title="طلب إجازة جديد"
      icon={<img src="/assets/images/icons/file.svg" alt="" />}
    >
      {/* بيانات الطلب */}
      <Box sx={{ pr: "4rem", mt: "0.5rem" }}>
        <Typography
          sx={{
            color: "#6C737F",
            fontSize: "14px",
            display: "flex",
            gap: "1rem",
          }}
        >
          رقم الطلب: <Typography component="span">#4444</Typography>
        </Typography>
        <Typography
          sx={{
            color: "#6C737F",
            fontSize: "14px",
            display: "flex",
            gap: "1rem",
          }}
        >
          تاريخ الطلب: <Typography component="span">10 أكتوبر، 2025</Typography>
        </Typography>
        <Box sx={{ mt: ".3rem" }}>
          <StatusChip status={"approved"} />
        </Box>
      </Box>

      <Grid container spacing={3} sx={{ py: "1rem" }}>
        {/* تاريخ بداية الإجازة */}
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
            تاريخ بداية الإجازة
          </Typography>
          <TextField fullWidth placeholder="09/10/2025" variant="outlined" />
        </Grid>

        {/* تاريخ نهاية الإجازة */}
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
            تاريخ إنتهاء الإجازة
          </Typography>
          <TextField fullWidth placeholder="16/10/2025" variant="outlined" />
        </Grid>

        {/* نوع الإجازة */}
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
            نوع الإجازة
          </Typography>
          <FormControl fullWidth>
            <Select
              value={leaveType}
              onChange={handleChangeLeaveType}
              displayEmpty
            >
              <MenuItem value="">
                <em style={{ color: "#9e9e9e" }}>اختر نوع الإجازة</em>
              </MenuItem>
              <MenuItem value="annual">سنوية</MenuItem>
              <MenuItem value="summer">صيفية</MenuItem>
              <MenuItem value="winter">شتوية</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        {/* مدة الإجازة */}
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
            مدة الإجازة (بالأيام)
          </Typography>
          <TextField fullWidth placeholder="5" variant="outlined" />
        </Grid>

        {/* الموظف البديل */}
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
            الموظف البديل
          </Typography>
          <TextField
            fullWidth
            placeholder="محمد بن عبدالله التركي"
            variant="outlined"
          />
        </Grid>

        {/* استلام راتب الإجازة مقدمًا */}
        <Grid size={{ md: 12 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
            <CustomCheckbox
              checked={receiveSalary}
              onChange={handleCheckboxChange}
            />
            <Typography sx={{ fontSize: "14px", color: "#161616" }}>
              إستلام راتب الإجازة مقدمًا
            </Typography>
          </Box>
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
            سبب الإجازة
          </Typography>
          <TextField
            fullWidth
            placeholder="أمور هامة"
            multiline
            rows={3}
            variant="outlined"
          />
        </Grid>

        {/* رفع المرفقات */}
        <Grid size={{ md: 12 }}>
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
