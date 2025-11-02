import React from "react";
import BreadCrumbs from "@/Components/BreadCrumbs";
import { Box,  Tab, Tabs, Typography } from "@mui/material";
import PersonalAccount from "./components/PersonalAccount";
import Notifications from "./components/Notifications";
import Security from "./components/Security";
import Appearance from "./components/Appearance";


// ✅ مكوّن عرض محتوى التابات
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

// ✅ خاصية الـ accessibility للتابز
function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

// ✅ المكون الرئيسي
export default function EmployeeProfile() {
  const [value, setValue] = React.useState(0);

  const handleChange = (_: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <>
      <BreadCrumbs
        crumbs={[{ name: "الرئيسية", path: "/" }, { name: "الإعدادات" }]}
      />

      <Box sx={{ mt: "2rem" }}>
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
          الإعدادات
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "#384250",
            mt: ".2rem",
          }}
        >
          إدارة حسابك وتفضيلاتك الشخصية{" "}
        </Typography>
      </Box>

      {/* ----------------------------------- */}

      <Box sx={{ width: "100%", mt: "2rem" }}>
        {/* Tabs */}
        <Box sx={{ borderBottom: 1, borderColor: "divider", width: "100%" }}>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="employee profile tabs"
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              "& .MuiTabs-flexContainer": {
                justifyContent: "space-between",
              },
            }}
          >
            <Tab label="الحساب الشخصي" {...a11yProps(0)} />
            <Tab label="الإشعارات" {...a11yProps(1)} />
            <Tab label="الأمان" {...a11yProps(2)} />
            <Tab label="المظهر" {...a11yProps(3)} />
          </Tabs>
        </Box>

        {/* محتوى كل تاب */}
        <CustomTabPanel value={value} index={0}>
          <PersonalAccount />
        </CustomTabPanel>

        <CustomTabPanel value={value} index={1}>
        <Notifications />
        </CustomTabPanel>

        <CustomTabPanel value={value} index={2}>
        <Security />
        </CustomTabPanel>

        <CustomTabPanel value={value} index={3}>
         <Appearance />
        </CustomTabPanel>
      </Box>
    </>
  );
}
