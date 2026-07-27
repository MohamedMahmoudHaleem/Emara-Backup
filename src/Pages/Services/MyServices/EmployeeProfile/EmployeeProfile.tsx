import CustomTabs from "@/Components/CustomTabs";
import { Box, Grid, Typography } from "@mui/material";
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
      <Typography fontWeight={700} fontSize={"20px"} mb={2}>
        الاطلاع على البيانات الشخصية والوظيفية للموظف
      </Typography>

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 4 }}>
          <EmployeeProfileData />
        </Grid>
        <Grid size={{ xs: 12, md: 8 }}>
          <Box sx={{ backgroundColor: "#fff", borderRadius: "16px", p: 2 }}>
            <CustomTabs tabs={getProfileTabs(abilities)} />
          </Box>
        </Grid>
      </Grid>
    </>
  );
}
