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
import NewSocialAddition from "./components/NewEmirateModels";
type MeetingCard = {
  id: number;
  title: string;
  status: StatusType;
  coming: StatusType;
  dec: string;
  count: number | string;
  date: string;
  Mostused: string;
  PDF: string;
};

const MeetingsCardData: MeetingCard[] = [
  {
    id: 1,
    title: "نموذج إجازة طارئة",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 600,
    date: " 14 أكتوبر، 2025",
    Mostused: "الأكثر استخدامًا",
    PDF: "PDF",
  },
  {
    id: 2,
    date: " 14 أكتوبر، 2025",
    Mostused: "الأكثر استخدامًا",
    PDF: "PDF",
    title: "نموذج إجازة طارئة",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 50,
  },
  {
    id: 3,
    date: " 14 أكتوبر، 2025",
    Mostused: "الأكثر استخدامًا",
    PDF: "PDF",
    title: "نموذج إجازة طارئة",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 40,
  },
  {
    id: 4,
    date: " 14 أكتوبر، 2025",
    Mostused: "الأكثر استخدامًا",
    PDF: "PDF",
    title: "نموذج إجازة طارئة",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: "1.5M",
  },
  {
    id: 1,
    date: " 14 أكتوبر، 2025",
    Mostused: "الأكثر استخدامًا",
    PDF: "PDF",
    title: "نموذج إجازة طارئة",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 600,
  },
  {
    id: 2,
    date: " 14 أكتوبر، 2025",
    Mostused: "الأكثر استخدامًا",
    PDF: "PDF",
    title: "نموذج إجازة طارئة",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 50,
  },
  {
    id: 3,
    date: " 14 أكتوبر، 2025",
    Mostused: "الأكثر استخدامًا",
    PDF: "PDF",
    title: "نموذج إجازة طارئة",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 40,
  },
  {
    id: 4,
    date: " 14 أكتوبر، 2025",
    Mostused: "الأكثر استخدامًا",
    PDF: "PDF",
    title: "نموذج إجازة طارئة",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: "1.5M",
  },
  {
    id: 1,
    date: " 14 أكتوبر، 2025",
    Mostused: "الأكثر استخدامًا",
    PDF: "PDF",
    title: "نموذج إجازة طارئة",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 600,
  },
  {
    id: 2,
    date: " 14 أكتوبر، 2025",
    Mostused: "الأكثر استخدامًا",
    PDF: "PDF",
    title: "نموذج إجازة طارئة",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 50,
  },
  {
    id: 3,
    date: " 14 أكتوبر، 2025",
    Mostused: "الأكثر استخدامًا",
    PDF: "PDF",
    title: "نموذج إجازة طارئة",
    status: "presence",
    coming: "coming",

    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 40,
  },
  {
    id: 4,
    date: " 14 أكتوبر، 2025",
    Mostused: "الأكثر استخدامًا",
    PDF: "PDF",
    title: "نموذج إجازة طارئة",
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
  Mostused: string;
  color: string;
  bg: string;
  border: string;
  PDF: string;
}

const workCardData = [
  {
    id: 1,
    title: " إجمالي النماذج",
    icon: "/assets/images/icons/calendar.svg",
    count: 30,
  },
  {
    id: 2,
    title: "المُضافة حديثًا",
    icon: "/assets/images/icons/timing.svg",
    count: 14,
  },
  {
    id: 3,
    title: "الأكثر استخدامًا",
    icon: "/assets/images/icons/clock.svg",
    count: 10,
  },
  {
    id: 4,
    title: "عدد التحميلات",
    icon: "/assets/images/icons/reject.svg",
    count: 5.2,
  },
];
export default function EmirateModels() {
  const [newVacation, setAddNewVacation] = useState(false);
  const closeAddNewVacation = useCallback(() => setAddNewVacation(false), []);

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
              { name: "نماذج الإمارة" },
            ]}
          />
        </Box>

        <SectionTitle
          title="نماذج الإمارة"
          description="جميع النماذج والطلبات الرسمية المعتمدة للمعاملات"
        />
        <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
          {workCardData.map((item) => (
            <Grid size={{ xs: 12, md: 6, lg: 3 }} key={item.id}>
              <CustomCard
                count={item.count}
                title={item.title}
                icon={item.icon}
                settings
              />
            </Grid>
          ))}
        </Grid>
        <NewSocialAddition open={newVacation} onClose={closeAddNewVacation} />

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
              النماذج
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
                        src="/assets/images/icons/news.svg"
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
                        src="/assets/images/icons/Astar.svg"
                      />
                      {item.Mostused}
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
                        src="/assets/images/icons/document.svg"
                      />
                      {item.PDF}
                    </Typography>
                  </Box>

                <Button
  style={{ width: "max-content" }}
  variant="contained"
  startIcon={
    <SvgColor
      width={20}
      src="/assets/images/icons/download.svg"
    />
  }
>
  تحميل النموذج
</Button>

                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
    </>
  );
}
