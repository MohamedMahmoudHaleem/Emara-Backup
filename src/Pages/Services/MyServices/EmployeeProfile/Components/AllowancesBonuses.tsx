import {
  Box,
  Button,
  FormControl,
  Grid,
  IconButton,
  MenuItem,
  Select,
  Typography,
  type SelectChangeEvent,
} from "@mui/material";
import { useCallback, useState } from "react";
import CustomTable from "../../../../../Components/CustomTable/CustomTable";
import { SvgColor } from "../../../../../Components/SvgColor/SvgColor";
import AllowancesBonusesModal from "./AllowancesBonusesModal";
import RewardCard from "./RewardCard";

const rewardsData = [
  {
    title: "مكافأة المبادرة المتميزة",
    date: "مارس، 2025",
    type: "مكافأة تشجيعية",
    amount: "30,000",
    status: "مدفوعة",
  },
  {
    title: "مكافأة اليوم الوطني",
    date: "مارس، 2025",
    type: "علاوة سنوية",
    amount: "2,000",
    status: "مدفوعة",
  },
  {
    title: "حافز التميز في الأداء",
    date: "مارس، 2025",
    type: "حافز ربع سنوي",
    amount: "8,000",
    status: "مدفوعة",
  },
];
export default function AllowancesBonuses() {
  const [residence, setResidence] = useState("");
  const [newsOpen, setNewsOpen] = useState(false);
  const closeNews = useCallback(() => setNewsOpen(false), []);
  const openNews = useCallback(() => setNewsOpen(true), []);
  const handleChangeResidence = (event: SelectChangeEvent) => {
    setResidence(event.target.value as string);
  };

  return (
    <>
      <Box sx={{ mt: 5 }}>
        <div>
          <AllowancesBonusesModal open={newsOpen} onClose={closeNews} />

          <CustomTable
            title=" البدلات"
            columns={[
              { key: "name", label: "اسم البدل" },
              { key: "allowanceValue", label: "قيمة البدل" },
              { key: "month", label: "الشهر" },
              { key: "condition", label: "الحالة" },
              {
                key: "actions",
                label: "الإجراءات",
                renderValue: () => (
                  <IconButton onClick={openNews}>
                    <img src="/assets/images/icons/eye.svg" alt="" />
                  </IconButton>
                ),
              },
            ]}
            rows={Array.from({ length: 10 }).map(() => ({
              name: "بدل السكن",
              allowanceValue: "2,000",
              month: "10",
              condition: "نشط",
            }))}
            hasPagination={true}
            totalPagesCount={2}
            page={1}
            hasSearch
            filters={"filters"}
            buttons={
              <>
                <FormControl fullWidth>
                  <Select
                    id="residence-select"
                    value={residence}
                    onChange={handleChangeResidence}
                    displayEmpty
                  >
                    <MenuItem value="">
                      <em
                        style={{
                          color: "#9e9e9e",
                          display: "flex",
                          alignItems: "center",
                          gap: ".5rem",
                        }}
                      >
                        <img src="/assets/images/icons/arrow-c.svg" alt="" />
                        تصدير كـ
                      </em>
                    </MenuItem>
                    <MenuItem value={10}> الخبر 1</MenuItem>
                    <MenuItem value={20}> الخبر 2</MenuItem>
                    <MenuItem value={30}> الخبر 3</MenuItem>
                  </Select>
                </FormControl>

                <Button
                  sx={{ bgcolor: "#0D121C", color: "#fff", minWidth: "160px" }}
                >
                  <SvgColor
                    src="/assets/images/icons/download.svg"
                    color="#fff"
                    width={15.5}
                  />
                  تحميل كشف الراتب
                </Button>
              </>
            }
          />
        </div>
      </Box>
      <Box
        sx={{
          p: "24px",
        }}
      >
        <Box
          sx={{
            mt: 2,
            mb: 0,
            display: "flex",
            gap: "1rem",
          }}
        >
          <Box
            sx={{
              bgcolor: "#F9FAFB",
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
              src={`/assets/images/icons/rewards.svg`}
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
              المكافآت
            </Typography>
            <Typography sx={{ color: "#384250", fontSize: "14px", mb: 3 }}>
              المكافآت الخاصة بالموظف
            </Typography>
          </Box>
        </Box>
        {/* --------------------------------- */}
        <Box>
          <Grid container spacing={2}>
            {rewardsData.map((item, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                <RewardCard {...item} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
    </>
  );
}
