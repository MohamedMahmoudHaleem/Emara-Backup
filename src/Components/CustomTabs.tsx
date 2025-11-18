import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import { useState } from "react";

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

interface TabData {
  label: string;
  content: React.ReactNode;
  disabled?: boolean;
}

interface CustomTabsProps {
  tabs: TabData[];
  defaultValue?: number;
  onChange?: (value: number) => void;
  tabsAriaLabel?: string;
}

export default function CustomTabs({
  tabs,
  defaultValue = 0,
  onChange,
  tabsAriaLabel = "basic tabs example",
}: CustomTabsProps) {
  const [value, setValue] = useState(defaultValue);

  const handleChange = (_: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
    if (onChange) {
      onChange(newValue);
    }
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Box position="relative">
        <Box
          sx={{
            borderBottom: 3,
            borderColor: "divider",
            position: "absolute",
            bottom: 0,
            width: 1,
            borderRadius: "9999px",
          }}
        />
        <Tabs
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          value={value}
          onChange={handleChange}
          aria-label={tabsAriaLabel}
          sx={{
            maxWidth: { xs: "90dvw", md: "unset" },
            "& .MuiTabs-flexContainer": {
              justifyContent: "space-between",
            },
          }}
          slotProps={{
            indicator: { sx: { height: 3, borderRadius: "9999px" } },
          }}
        >
          {tabs?.map((tab, index) => (
            <Tab
              key={index}
              label={tab?.label}
              disabled={tab?.disabled}
              sx={{
                color: "#384250",
                fontWeight: 500,
                "&.Mui-selected": { fontWeight: 700, color: "text.primary" },
                flexGrow: 1,
              }}
              {...a11yProps(index)}
            />
          ))}
        </Tabs>
      </Box>
      {tabs?.map((tab, index) => (
        <CustomTabPanel key={index} value={value} index={index}>
          {tab?.content}
        </CustomTabPanel>
      ))}
    </Box>
  );
}
