import { Box, Tab, Tabs } from "@mui/material";
import React from "react";
import BreadCrumbs from "../../../../Components/BreadCrumbs";
import AllowancesBonuses from "./Components/AllowancesBonuses";
import DefinitionEmployee from "./Components/DefinitionEmployee";
import EmployeeProfileData from "./Components/EmployeeProfileData";
import FunctionalData from "./Components/FunctionalData";
import PersonalData from "./Components/PersonalData";
import Salaries from "./Components/Salaries";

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
export default function EmployeeProfile() {
  const [value, setValue] = React.useState(0);

  const handleChange = (_: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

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
            <Tab label="البيانات الشخصية" {...a11yProps(0)} />
            <Tab label="  البيانات الوظيفية" {...a11yProps(1)} />
            <Tab label="الرواتب" {...a11yProps(2)} />
            <Tab label="البدلات و المكافآت" {...a11yProps(3)} />
            <Tab label="تعريف الموظف" {...a11yProps(4)} />
          </Tabs>
        </Box>

        <CustomTabPanel value={value} index={0}>
          <PersonalData />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          <FunctionalData />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={2}>
          <Salaries />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={3}>
          <AllowancesBonuses />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={4}>
          <DefinitionEmployee />
        </CustomTabPanel>
      </Box>
    </>
  );
}
