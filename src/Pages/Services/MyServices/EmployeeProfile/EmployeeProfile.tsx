import BreadCrumbs from "@/Components/BreadCrumbs";
import CustomTabs from "@/Components/CustomTabs";
import { Box } from "@mui/material";
import DefinitionEmployee from "./Components/DefinitionEmployee/DefinitionEmployee";
import EmployeeProfileData from "./Components/EmployeeProfileData";
import FunctionalData from "./Components/FunctionalData/FunctionalData";
import PersonalData from "./Components/PersonalData/PersonalData";
import Salaries from "./Components/Salaries/Salaries";
import { TAbilities, useAbilities } from "@/Contexts/AbilitiesContext";

const getProfileTabs = (abilities: TAbilities) => [
  { label: "البيانات الشخصية", content: <PersonalData /> },
  { label: "  البيانات الوظيفية", content: <FunctionalData /> },
  ...(abilities?.salaries?.view_any
    ? [{ label: "الرواتب", content: <Salaries /> }]
    : []),
  { label: "تعريف الموظف", content: <DefinitionEmployee /> },
];

export default function EmployeeProfile() {
  const { abilities } = useAbilities();

  return (
    <>
      <BreadCrumbs
        crumbs={[
          { name: "الرئيسية", path: "/" },
          { name: "الملف التعريفي للموظف" },
        ]}
      />
      <EmployeeProfileData />
      <Box sx={{ mt: "2rem" }}>
        <CustomTabs tabs={getProfileTabs(abilities)} />
      </Box>
    </>
  );
}
