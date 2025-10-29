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
import BreadCrumbs from "../../../../Components/BreadCrumbs";
import VacationsCard from "./Components/VacationsCard";

import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { DemoContainer, DemoItem } from "@mui/x-date-pickers/internals/demo";
import { ar } from "date-fns/locale/ar";
import { useCallback, useState } from "react";
import CustomTable from "../../../../Components/CustomTable/CustomTable";
import StatusChip, { type StatusType } from "../../../../Components/StatusChip";
import { SvgColor } from "./../../../../Components/SvgColor/SvgColor";
import AddNewVacationModal from "./Components/AddNewVacationModal";
import LeaveDetailsModal from "./Components/LeaveDetailsModal";

interface Task {
  status: StatusType;
  title: string;
  date: string;
  color: string;
  bg: string;
  border: string;
}
const rewardsData = [
  {
    title: "إجازة سنوية",
    availableBalance: " 18",
    balanceUsed: "4",
    totalBalance: "22",
  },
  {
    title: "إجازة مرضية",
    availableBalance: " 30",
    balanceUsed: " 0",
    totalBalance: "30",
  },
  {
    title: "إجازة طارئة",
    availableBalance: " 7",
    balanceUsed: "1",
    totalBalance: "6",
  },
];
const leaves: Task[] = [
  {
    title: "إجازة سنوية",
    date: "12 : 14 أكتوبر، 2025",
    status: "approved",
    color: "#085D3A",
    bg: "#ECFDF3",
    border: "#ABEFC6",
  },
  {
    title: "إجازة طارئة",
    date: "12 : 14 أكتوبر، 2025",
    status: "underReview",
    color: "#93370D",
    bg: "#FFFAEB",
    border: "#93370d72",
  },
  {
    title: "إجازة سنوية",
    date: "20 : 25 أغسطس، 2025",
    status: "rejected",
    color: "#912018",
    bg: "#FEF3F2",
    border: "#91201872",
  },
];

export default function Vacations() {
  const [newsOpen, setNewsOpen] = useState(false);
  const closeNews = useCallback(() => setNewsOpen(false), []);
  const openNews = useCallback(() => setNewsOpen(true), []);

  const [newVacation, setAddNewVacation] = useState(false);
  const closeAddNewVacation = useCallback(() => setAddNewVacation(false), []);
  const openAddNewVacation = useCallback(() => setAddNewVacation(true), []);
  const [residence, setResidence] = useState("");

  const handleChangeResidence = (event: SelectChangeEvent) => {
    setResidence(event.target.value as string);
  };
  return (
    <>
      <BreadCrumbs
        crumbs={[{ name: "الرئيسية", path: "/" }, { name: "الإجازات" }]}
      />
      <Box
        sx={{
          justifyContent: "space-between",
          display: "flex",
          alignItems: "center",
          mt: "2rem",
          mb: "1.5rem",
        }}
      >
        <Box>
          <Typography
            component="h1"
            sx={{
              fontSize: "18px",
              color: "#161616",
              fontWeight: "700",
              p: "0",
              m: "0",
            }}
          >
            الإجازات
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "#384250",
              mt: ".2rem",
            }}
          >
            تقديم ومتابعة طلبات الإجازات ورصيد الإجازات المتاح
          </Typography>
        </Box>

        <IconButton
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
          onClick={openAddNewVacation}
        >
          <img
            style={{ marginTop: ".3rem" }}
            src={`/assets/images/icons/plus.svg`}
            alt=""
            width={16}
          />{" "}
          طلب إجازة جديدة
        </IconButton>
      </Box>
      <AddNewVacationModal open={newVacation} onClose={closeAddNewVacation} />

      {/* --------------------------------------- */}
      <Box>
        <Grid container spacing={2}>
          {rewardsData.map((item, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
              <VacationsCard {...item} />
            </Grid>
          ))}
        </Grid>
      </Box>
      {/* --------------------------------------- */}

      <Box sx={{ my: 5 }}>
        <Typography
          component="h1"
          sx={{
            fontSize: "18px",
            color: "#161616",
            fontWeight: "700",
            p: "0",
            m: "0",
          }}
        >
          التقويم السنوي
        </Typography>

        <Grid container spacing={2} sx={{ my: "2rem" }}>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Box sx={{ width: "100%" }}>
              <LocalizationProvider
                dateAdapter={AdapterDateFns}
                adapterLocale={ar}
              >
                <DemoContainer components={["DateCalendar", "DateCalendar"]}>
                  <DemoItem>
                    <DateCalendar defaultValue={new Date("2022-04-17")} />
                  </DemoItem>
                </DemoContainer>
              </LocalizationProvider>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 8 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  mt: "1.5rem",
                }}
              >
                <Typography
                  component="h1"
                  sx={{
                    fontSize: "16px",
                    color: "#161616",
                    fontWeight: "600",
                    p: "0",
                    m: "0",
                  }}
                >
                  الإجازات المجدولة{" "}
                </Typography>
                <Typography
                  component="h1"
                  sx={{
                    fontSize: "16px",
                    color: "#1F2A37",
                    fontWeight: "500",
                    p: "0",
                    m: "0",
                    width: "32px",
                    height: "32px",
                    border: "solid #E5E7EB 1px",
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  4
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
                <Box
                  sx={{
                    width: "32px",
                    height: "32px",
                    border: "solid 1px #D2D6DB",
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <SvgColor src="/assets/images/icons/arrow.svg" width={12} />
                </Box>
                <Box
                  sx={{
                    transform: "rotate(180deg)",
                    width: "32px",
                    height: "32px",
                    border: "solid 1px #D2D6DB",
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <SvgColor src="/assets/images/icons/arrow.svg" width={12} />
                </Box>
              </Box>
            </Box>
            <Grid container spacing={2} sx={{ mt: "1rem" }}>
              {leaves.map((leave, index) => (
                <Grid key={index} size={{ xs: 12, sm: 12, md: 12 }}>
                  <Box
                    sx={{
                      bgcolor: "#F9FAFB",
                      p: "20px",
                      borderRadius: "16px",
                      width: "100%",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <Box>
                        <Typography
                          sx={{
                            fontSize: "18px",
                            color: "#1F2A37",
                            fontWeight: "700",
                          }}
                        >
                          {leave.title}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "16px",
                            color: "#1F2A37",
                            fontWeight: "400",
                            display: "flex",
                            alignItems: "center",
                            gap: ".5rem",
                            mt: ".4rem",
                          }}
                        >
                          <SvgColor
                            color="#000"
                            width={15.5}
                            src="/assets/images/icons/calendar.svg"
                          />
                          {leave.date}
                        </Typography>
                      </Box>
                      {/* <Typography
                        sx={{
                          border: `${leave.border} solid 1px`,
                          bgcolor: leave.bg,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: leave.color,
                          fontWeight: "500",
                          fontSize: "15px",
                          borderRadius: "100px",
                          px: "1rem",
                          py: ".2rem",
                          gap: ".5rem",
                        }}
                      >
                        <Typography
                          sx={{
                            width: "10px",
                            height: "10px",
                            bgcolor: leave.color,
                            borderRadius: "100px",
                          }}
                        ></Typography>
                        {leave.status}
                      </Typography> */}

                      <StatusChip status={leave.status} />
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Box>
      {/* --------------------------------------- */}

      <Box sx={{ mt: 5 }}>
        <div>
          <LeaveDetailsModal open={newsOpen} onClose={closeNews} />

          <CustomTable
            title="كشف الإجازات"
            columns={[
              { key: "requestNumber", label: "رقم الطلب" },
              { key: "requestDate", label: "تاريخ الطلب" },
              { key: "leaveType", label: "نوع الإجازة" },
              { key: "leaveDuration", label: "مدة الإجازة" },
              { key: "startDate", label: "تاريخ بداية الإجازة" },
              { key: "endDate", label: "تاريخ إنتهاء الإجازة" },
              { key: "status", label: "حالة الطلب" },

              {
                key: "actions",
                label: "الإجراءات",
                renderValue: () => (
                  <>
                    <IconButton onClick={openNews}>
                      <img
                        src="/assets/images/icons/eye.svg"
                        width={16}
                        alt=""
                      />
                    </IconButton>
                    <IconButton>
                      <SvgColor
                        color="#000"
                        width={16}
                        src="/assets/images/icons/pen.svg"
                      />
                    </IconButton>
                    <IconButton>
                      <img
                        src="/assets/images/icons/delete.svg"
                        width={16}
                        alt=""
                      />
                    </IconButton>
                  </>
                ),
              },
            ]}
            rows={Array.from({ length: 10 }).map(() => ({
              requestNumber: "4444",
              requestDate: "10 أكتوبر، 2025",
              leaveType: "سنوية",
              leaveDuration: "5",
              startDate: "11 أكتوبر، 2025",
              endDate: "16 أكتوبر، 2025",
              status: "قيد المراجعة",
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
                  sx={{ bgcolor: "#0D121C", color: "#fff", minWidth: "170px" }}
                >
                  <SvgColor
                    src="/assets/images/icons/download.svg"
                    color="#fff"
                    width={15.5}
                  />
                  تحميل كشف الإجازات
                </Button>
              </>
            }
          />
        </div>
      </Box>
    </>
  );
}
