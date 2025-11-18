import BreadCrumbs from "@/Components/BreadCrumbs";
import CustomTabs from "@/Components/CustomTabs";
import Loader from "@/Components/Loader";
import { useSettings } from "@/Contexts/SettingsContext";
import { Box, Typography } from "@mui/material";
import Appearance from "./components/Appearance";
import Notifications from "./components/Notifications/Notifications";
import PersonalAccount from "./components/PersonalAccount";
import Security from "./components/Security";
import { EditSettingsContextProvider } from "./context/EditSettingsContext";

const myTabs = [
  { label: "الحساب الشخصي", content: <PersonalAccount /> },
  { label: "الإشعارات", content: <Notifications /> },
  { label: "الأمان", content: <Security /> },
  { label: "المظهر", content: <Appearance /> },
];

export default function EmployeeProfile() {
  const { isLoading } = useSettings();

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
          إدارة حسابك وتفضيلاتك الشخصية
        </Typography>
      </Box>

      <Box sx={{ width: "100%", mt: "2rem" }}>
        <EditSettingsContextProvider>
          {isLoading ? <Loader /> : <CustomTabs tabs={myTabs} />}
        </EditSettingsContextProvider>
      </Box>
    </>
  );
}
