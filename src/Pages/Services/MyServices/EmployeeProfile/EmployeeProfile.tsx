import { Box } from "@mui/material";
import AllowancesBonuses from "./Components/AllowancesBonuses";
import EmployeeProfileData from "./Components/EmployeeProfileData";
import FunctionalData from "./Components/FunctionalData";
import PersonalData from "./Components/PersonalData";
import Salaries from "./Components/Salaries";
import BreadCrumbs from "@/Components/BreadCrumbs";
import CustomTabs from "@/Components/CusotmTabs";
import DefinitionEmployee from "./Components/DefinitionEmployee";

const myTabs = [
  { label: "البيانات الشخصية", content: <PersonalData /> },
  { label: "  البيانات الوظيفية", content: <FunctionalData /> },
  { label: "الرواتب", content: <Salaries /> },
  { label: "البدلات و المكافآت", content: <AllowancesBonuses /> },
  { label: "تعريف الموظف", content: <DefinitionEmployee /> },
  
];

export default function EmployeeProfile() {
  return (
    <>
      <BreadCrumbs
        crumbs={[
          { name: "الرئيسية", path: "/" },
          { name: "الملف التعريفي للموظف" },
        ]}
      />
      <EmployeeProfileData />
      <Box sx={{ width: "100%", mt: "2rem" }}>
        <CustomTabs tabs={myTabs} />
      </Box>
    </>
  );
}
