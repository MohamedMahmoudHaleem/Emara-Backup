import BreadCrumbs from "@/Components/BreadCrumbs";
import { Box, Typography } from "@mui/material";
import PersonalAccount from "./components/PersonalAccount";
import Notifications from "./components/Notifications";
import Security from "./components/Security";
import Appearance from "./components/Appearance";
import CustomTabs from "@/Components/CusotmTabs";

const myTabs = [
  { label: "الحساب الشخصي", content: <PersonalAccount /> },
  { label: "الإشعارات", content: <Notifications /> },
  { label: "الأمان", content: <Security /> },
  { label: "المظهر", content: <Appearance /> },
];



// ✅ المكون الرئيسي
export default function EmployeeProfile() {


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
        <CustomTabs tabs={myTabs} />
      </Box>
    </>
  );
}
