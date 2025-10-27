import {
  Badge,
  Box,
  Button,
  Grid,
  InputAdornment,
  Popover,
  TextField,
  Typography,
} from "@mui/material";
import BreadCrumbs from "../../Components/BreadCrumbs";
import SectionTitle from "../../Components/SectionTitle";
import { SvgColor } from "../../Components/SvgColor";
import CustomCard from "../../Components/CustomCard";
import StatusChip, { type StatusType } from "../../Components/StatusChip";
import { DateCalendar, LocalizationProvider } from "@mui/x-date-pickers";
import { DemoContainer, DemoItem } from "@mui/x-date-pickers/internals/demo";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { ar } from "date-fns/locale/ar";
import { useCallback, useState } from "react";
import SettingsButton from "../../Components/SettingsButton";
import GreetingCardsAdd from "./components/GreetingCardsAdd";
type MeetingCard = {
  id: number;
  title: string;
  status: StatusType;
  coming: StatusType;
  dec: string;
  count: number | string;
  date: string;
  to: string;
  
};

const MeetingsCardData: MeetingCard[] = [
  {
    id: 1,
    title: "شهر رمضان المُبارك",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 600,
    date: " 14 أكتوبر، 2025",
    to: "عامه",
    
  },
  {
    id: 2,
    date: " 14 أكتوبر، 2025",
    to: "عامه",
    
    title: "شهر رمضان المُبارك",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 50,
  },
  {
    id: 3,
    date: " 14 أكتوبر، 2025",
    to: "عامه",
    
    title: "شهر رمضان المُبارك",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 40,
  },
  {
    id: 4,
    date: " 14 أكتوبر، 2025",
    to: "عامه",
    
    title: "شهر رمضان المُبارك",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: "1.5M",
  },
  {
    id: 1,
    date: " 14 أكتوبر، 2025",
    to: "عامه",
    
    title: "شهر رمضان المُبارك",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 600,
  },
  {
    id: 2,
    date: " 14 أكتوبر، 2025",
    to: "عامه",
    
    title: "شهر رمضان المُبارك",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 50,
  },
  {
    id: 3,
    date: " 14 أكتوبر، 2025",
    to: "عامه",
    
    title: "شهر رمضان المُبارك",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 40,
  },
  {
    id: 4,
    date: " 14 أكتوبر، 2025",
    to: "عامه",
    
    title: "شهر رمضان المُبارك",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: "1.5M",
  },
  {
    id: 1,
    date: " 14 أكتوبر، 2025",
    to: "عامه",
    
    title: "شهر رمضان المُبارك",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 600,
  },
  {
    id: 2,
    date: " 14 أكتوبر، 2025",
    to: "عامه",
    
    title: "شهر رمضان المُبارك",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 50,
  },
  {
    id: 3,
    date: " 14 أكتوبر، 2025",
    to: "عامه",
    
    title: "شهر رمضان المُبارك",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 40,
  },
  {
    id: 4,
    date: " 14 أكتوبر، 2025",
    to: "عامه",
    
    title: "شهر رمضان المُبارك",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: "1.5M",
  },
];
interface Task {
  status: StatusType;
  title: string;
  date: string;
  months: string;
  color: string;
  bg: string;
  border: string;
  suitable: string;
}
const leaves: Task[] = [
  {
    title: "شهر رمضان المُبارك",
    date: " 14 أكتوبر، 2025",
    months: "ثلاثة أشهر مُتبقية",
    suitable: "مناسبة دينية",
    status: "approved",
    color: "#085D3A",
    bg: "#ECFDF3",
    border: "#ABEFC6",
  },
  {
    title: "يوم التأسيس",
    date: " 14 أكتوبر، 2025",
    months: "ثلاثة أشهر مُتبقية",
    suitable: "مناسبة دينية",
    status: "underReview",
    color: "#93370D",
    bg: "#FFFAEB",
    border: "#93370d72",
  },
  {
    title: "شهر رمضان المُبارك",
    date: " 25 أغسطس، 2025",
    months: "ثلاثة أشهر مُتبقية",
    suitable: "مناسبة دينية",
    status: "rejected",
    color: "#912018",
    bg: "#FEF3F2",
    border: "#91201872",
  },
];
const workCardData = [
  {
    id: 1,
    title: "إجمالي الاجتماعات",
    icon: "/assets/images/icons/gift-card.svg",
    count: 456,
  },
  {
    id: 2,
    title: "البطاقات المُرسلة",
    icon: "/assets/images/icons/timing.svg",
    count: 20,
  },
  {
    id: 3,
    title: "البطاقات المُستلمة",
    icon: "/assets/images/icons/mailOpen.svg",
    count: 10,
  },
];
export default function GreetingCards() {
  const [newVacation, setAddNewVacation] = useState(false);
  const closeAddNewVacation = useCallback(() => setAddNewVacation(false), []);
  const openAddNewVacation = useCallback(() => setAddNewVacation(true), []);

  const [filterAnchorEl, setFilterAnchorEl] = useState<null | HTMLElement>(
    null
  );

  const handleFilterClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setFilterAnchorEl(event.currentTarget);
  };

  const handleFilterClose = () => {
    setFilterAnchorEl(null);
  };

  const filterOpen = Boolean(filterAnchorEl);

  return (
    <>
      <Box>
        <Box sx={{ mb: 4 }}>
          <BreadCrumbs
            crumbs={[
              { name: "الرئيسية", path: "/" },
              { name: "الخدمات" },
              { name: "خدمات أخرى" },
              { name: "بطاقات التهنئة" },
            ]}
          />
        </Box>

        <SectionTitle
          title="بطاقات التهنئة"
          description="إدارة المواعيد والاجتماعات الخاصة بك"
          button={
            <Button
              onClick={openAddNewVacation}
              variant="contained"
              startIcon={
                <SvgColor width={20} src="/assets/images/icons/send.svg" />
              }
            >
              إرسال بطاقة تهنئة
            </Button>
          }
        />
        <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
          {workCardData.map((item) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.id}>
              <CustomCard
                count={item.count}
                title={item.title}
                icon={item.icon}
                settings
              />
            </Grid>
          ))}
        </Grid>
        <GreetingCardsAdd open={newVacation} onClose={closeAddNewVacation} />

        {/* --------------------------------------- */}
        <Box sx={{ my: 5 }}>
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
                    المناسبات القادمة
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
                    2
                  </Typography>
                </Box>
                {/* <Box
                  sx={{ display: "flex", alignItems: "center", gap: ".5rem" }}
                >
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
                </Box> */}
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
                        <Box sx={{ display: "flex", gap: "1rem",alignItems:"center" }}>
                          <Typography
                            sx={{
                              fontSize: "18px",
                              color: "#1F2A37",
                              fontWeight: "700",
                            }}
                          >
                            {leave.title}
                          </Typography>
                          <Box sx={{ display: "flex", gap: ".3rem",alignItems:"center" }}>
                            <Typography
                              sx={{
                                fontSize: "12px",
                                color: "#1F2A37",
                                fontWeight: "400",
                                display: "flex",
                                alignItems: "center",
                                gap: ".2rem",
                                mt: ".4rem",
                                border: "solid 1px #E5E7EB",
                                borderRadius: "4px",
                                p: "2px 4px",
                              }}
                            >
                              <SvgColor
                                color="#000"
                                width={12}
                                src="/assets/images/icons/calendar.svg"
                              />
                              {leave.date}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "12px",
                                color: "#80519F",
                                fontWeight: "400",
                                display: "flex",
                                alignItems: "center",
                                gap: ".2rem",
                                mt: ".4rem",
                                border: "solid 1px #E5E7EB",
                                borderRadius: "4px",
                                p: "2px 4px",
                              }}
                            >
                              
                              {leave.months}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "12px",
                                color: "#1849A9",
                                fontWeight: "400",
                                display: "flex",
                                alignItems: "center",
                                gap: ".2rem",
                                mt: ".4rem",
                                border: "solid 1px #E5E7EB",
                                borderRadius: "4px",
                                p: "2px 4px",
                              }}
                            >
                              
                              {leave.suitable}
                            </Typography>
                          </Box>
                        </Box>
                        <Button
                        sx={{bgcolor:"#000"}}
                          variant="contained"
                          startIcon={
                            <SvgColor
                              width={20}
                              src="/assets/images/icons/send.svg"
                            />
                          }
                        >
                          إرسال تهنئة
                        </Button>
                        {/* <StatusChip status={leave.status} /> */}
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Box>
        {/* --------------------------------------- */}
        <Box>
          <Box
            sx={{
              display: "flex",
              gap: 2,
              alignItems: "center",
              justifyContent: "space-between",
              p: "0.5rem",
              width: "100%",
              mt: "3rem",
            }}
          >
            <Typography fontSize={18} fontWeight={700}>
              البطاقات
            </Typography>

            <Box display="flex" gap={2}>
              <TextField
                size="small"
                placeholder="بحث ..."
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <img
                          src="/assets/images/icons/search.svg"
                          alt="search"
                        />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={{ width: 1, maxWidth: 320 }}
              />

              <Box sx={{ display: "flex", gap: "10px" }}>
                <Badge color="error" variant="dot">
                  <Button
                    sx={{
                      borderColor: "border.secondary",
                      width: 40,
                      height: 40,
                      minWidth: "unset",
                    }}
                    variant="outlined"
                    onClick={handleFilterClick}
                  >
                    <img
                      src="/assets/images/icons/table/filter.svg"
                      alt="filter"
                    />
                  </Button>
                </Badge>

                <Popover
                  open={filterOpen}
                  anchorEl={filterAnchorEl}
                  onClose={handleFilterClose}
                  anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "left",
                  }}
                  slotProps={{
                    paper: {
                      elevation: 1,
                      sx: { borderRadius: "0.75rem", p: 2, minWidth: 220 },
                    },
                  }}
                >
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={1}
                  >
                    <Typography fontWeight={600}>الفلاتر</Typography>
                    <Button size="small" onClick={handleFilterClose}>
                      إعادة تعيين
                    </Button>
                  </Box>

                  <Typography variant="body2" color="text.secondary">
                    لا توجد فلاتر حالياً.
                  </Typography>
                </Popover>
              </Box>
            </Box>
          </Box>
          {/* --------------------- */}
          <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
            {MeetingsCardData.map((item) => (
              <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.id}>
                <Box
                  sx={{
                    bgcolor: "#F9FAFB",
                    p: "16px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "1.2rem",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        borderRadius: 4,
                        backgroundColor: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxSizing: "content-box",
                      }}
                    >
                      <SvgColor
                        color="#067647"
                        width={22}
                        src="/assets/images/icons/moon-02.svg"
                      />
                    </Box>
                    <SettingsButton menuItems={[{ label: "Edit" }]} />
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      gap: ".5rem",
                    }}
                  >
                    <Typography
                      sx={{
                        color: "#1F2A37",
                        fontSize: "18px",
                        fontWeight: "700",
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      sx={{
                        color: "#1F2A37",
                        fontSize: "16px",
                        fontWeight: "400",
                      }}
                    >
                      {item.dec}
                    </Typography>
                  </Box>
                  <Box sx={{ display: "flex", gap: ".5rem" }}>
                    <StatusChip status={item.coming} />
                    <StatusChip status={item.status} />
                  </Box>

                  <Box sx={{ display: "flex", gap: ".3rem" }}>
                    <Typography
                      sx={{
                        fontSize: "12px",
                        color: "#1F2A37",
                        fontWeight: "400",
                        display: "flex",
                        alignItems: "center",
                        gap: ".2rem",
                        mt: ".4rem",
                        border: "solid 1px #E5E7EB",
                        borderRadius: "4px",
                        p: "2px 4px",
                      }}
                    >
                      <SvgColor
                        color="#000"
                        width={12}
                        src="/assets/images/icons/calendar.svg"
                      />
                      {item.date}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "12px",
                        color: "#1F2A37",
                        fontWeight: "400",
                        display: "flex",
                        alignItems: "center",
                        gap: ".2rem",
                        mt: ".4rem",
                        border: "solid 1px #E5E7EB",
                        borderRadius: "4px",
                        p: "2px 4px",
                      }}
                    >
                      <SvgColor
                        color="#000"
                        width={12}
                        src="/assets/images/icons/user.svg"
                      />
                      إلى:{item.to}
                    </Typography>
               
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
    </>
  );
}
