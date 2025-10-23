import {
  Badge,
  Box,
  Button,
  Grid,
  InputAdornment,
  Popover,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import BreadCrumbs from "../../Components/BreadCrumbs";
import SectionTitle from "../../Components/SectionTitle";
import { SvgColor } from "../../Components/SvgColor/SvgColor";
import CustomCard from "../../Components/CustomCard";

import React, { useState } from "react";
import Videos from "./Components/Videos";
import Photos from "./Components/Photos";
import Events from "./Components/Events";
import PressReleases from "./Components/PressReleases";
import News from "./Components/News";

const workCardData = [
  {
    id: 1,
    title: "خبر و مقال",
    icon: "/assets/images/icons/news.svg",
    count: 600,
  },
  {
    id: 2,
    title: "فعالية",
    icon: "/assets/images/icons/calendar.svg",
    count: 50,
  },
  {
    id: 3,
    title: "بيان صحفي",
    icon: "/assets/images/icons/file.svg",
    count: 40,
  },
  {
    id: 4,
    title: "المشاهدات",
    icon: "/assets/images/icons/eye.svg",
    count: "1.5M",
  },
];
interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}
export default function MediaCoverage() {
    const [value, setValue] = React.useState(0);
  
    const handleChange = (_: React.SyntheticEvent, newValue: number) => {
      setValue(newValue);
    };
  
  // 🟢 Popover (الفلتر)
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
    <Box>
      {/* ✅ المسار */}
      <Box sx={{ mb: 4 }}>
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الخدمات" },
            { name: "خدمات أخرى" },
            { name: "التغطية الإعلامية" },
          ]}
        />
      </Box>

      {/* ✅ العنوان */}
      <SectionTitle
        title="التغطية الإعلامية"
        description="لمتابعة آخر الأخبار والفعاليات والتقارير الإعلامية"
        button={
          <Button
            variant="contained"
            startIcon={
              <SvgColor width={20} src="/assets/images/icons/download.svg" />
            }
          >
            تحميل التقرير
          </Button>
        }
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

      {/* ✅ البحث والفلترة */}
      <Box
        sx={{
          display: "flex",
          gap: 2,
          alignItems: "center",
          justifyContent: "space-between",
          p: "0.5rem",
          width: "100%",
        }}
      >
        <Typography fontSize={18} fontWeight={700}>
          التغطية الإعلامية
        </Typography>

        <Box display="flex" gap={2}>
          {/* 🔍 حقل البحث */}
          <TextField
            size="small"
            placeholder="بحث ..."
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <img src="/assets/images/icons/search.svg" alt="search" />
                </InputAdornment>
              ),
            }}
            sx={{ width: 1, maxWidth: 320 }}
          />

          {/* 🧩 زر الفلترة */}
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
                <img src="/assets/images/icons/table/filter.svg" alt="filter" />
              </Button>
            </Badge>

            {/* 🧾 قائمة الفلترة */}
            <Popover
              open={filterOpen}
              anchorEl={filterAnchorEl}
              onClose={handleFilterClose}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
              PaperProps={{
                elevation: 1,
                sx: { borderRadius: "0.75rem", p: 2, minWidth: 220 },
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

              {/* عناصر الفلتر (placeholder مؤقت) */}
              <Typography variant="body2" color="text.secondary">
                لا توجد فلاتر حالياً.
              </Typography>
            </Popover>
          </Box>
        </Box>
      </Box>
      <Box>
            <Box sx={{ width: "100%", mt: "2rem" }}>
        <Box sx={{ borderBottom: 1, borderColor: "divider", width: "100%" }}>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="basic tabs example"
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              "& .MuiTabs-flexContainer": {
                justifyContent: "space-between",
              },
            }}
          >
            <Tab label="الأخبار" {...a11yProps(0)} />
            <Tab label="البيانات الصحفية" {...a11yProps(1)} />
            <Tab label="الفعاليات" {...a11yProps(2)} />
            <Tab label="الصور" {...a11yProps(3)} />
            <Tab label="الفيديوهات" {...a11yProps(4)} />
          </Tabs>
        </Box>

        <CustomTabPanel value={value} index={0}>
         <News />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
         <PressReleases />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={2}>
        <Events />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={3}>
          <Photos />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={4}>
       <Videos />
        </CustomTabPanel>
      </Box>
      </Box>
    </Box>
  );
}
