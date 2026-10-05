import Loader from "@/Components/Loader";
import SectionTitle from "@/Components/SectionTitle";
import { showCaseService } from "@/services/tickets/employeeTickets";
import { Avatar, Box, Grid, Stack, Tab, Tabs, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useParams } from "react-router-dom";
import CaseDetails from "./CaseDetails";

interface TabPanelProps {
  children?: React.ReactNode;
  index: string;
  value: string;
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
      {value === index && <div>{children}</div>}
    </div>
  );
}

function a11yProps(index: string) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

const tabs = [
  { label: "تفاصيل الطلب", key: "details" },
  { label: "مسار العمل", key: "workflow" },
  { label: "التسلسل الزمني للإجراءات", key: "logs" },
];

export default function ShowTicket() {
  const { caseId, ticketId } = useParams();
  const [currentTab, setCurrentTab] = useState("details");

  const handleChange = (_: React.SyntheticEvent, newValue: string) => {
    setCurrentTab(newValue);
  };

  const { data, isLoading } = useQuery({
    queryFn: () =>
      caseId && ticketId && showCaseService({ id: caseId, ticketId }),
    queryKey: ["show-case", ticketId, caseId],
    enabled: !!caseId && !!ticketId,
  });

  return (
    <Box>
      <SectionTitle title="إدارة ومتابعة الطلب" />

      <Box sx={{ p: 2, backgroundColor: "#fff", borderRadius: "16px" }}>
        {isLoading ? (
          <Loader />
        ) : (
          <>
            <Stack direction="row" gap={1} mb={1.5}>
              <Typography fontWeight={700} fontSize={20}>
                عرض الطلب
              </Typography>

              <InfoBox>#{caseId}</InfoBox>
              <InfoBox>
                <img src="/assets/images/icons/calendar.svg" alt="" />{" "}
                {data?.created_at?.human}
              </InfoBox>
            </Stack>
            <Stack direction="row" gap={2} mb={1.5}>
              <Typography>حالة الطلب الحالية</Typography>
            </Stack>

            <Stack direction="row" gap={1}>
              <Avatar
                // src={manager?.avatar?.url || ""}
                // alt={manager?.name}
                style={{ width: 32, height: 32 }}
              >
                {/* {manager?.name?.charAt(0)?.toUpperCase()} */}
              </Avatar>
              <Box>
                <Typography fontWeight={700} variant="body2">
                  {/* {manager?.name} */}
                </Typography>
                <Typography color="#1F2A37" variant="caption">
                  {/* {position ?? "مدير الإدارة"} */}
                </Typography>
              </Box>
            </Stack>
          </>
        )}
      </Box>

      <Grid container spacing={2} mt={3}>
        <Grid size={{ xs: 12, md: 3 }}>
          <Tabs
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            value={currentTab}
            onChange={handleChange}
            aria-label={"review-tabs"}
            orientation="vertical"
            sx={{ "& .MuiTab-root": { alignItems: "flex-start" } }}
            slotProps={{
              indicator: {
                sx: {
                  height: "24px !important",
                  borderRadius: "9999px",
                  width: "3px",
                  top: "50%",
                  transform: "translateY(50%)",
                  right: "auto",
                  left: 0,
                },
              },
            }}
          >
            {tabs?.map((tab) => (
              <Tab
                key={tab?.key}
                label={tab?.label}
                sx={{
                  color: "#384250",
                  fontWeight: 500,
                  "&.Mui-selected": { fontWeight: 700, color: "text.primary" },
                  flexGrow: 1,
                }}
                {...a11yProps(tab?.key)}
              />
            ))}
          </Tabs>
        </Grid>
        <Grid size={{ xs: 12, md: 9 }}>
          <Box sx={{ backgroundColor: "#fff", borderRadius: "16px", p: 2 }}>
            <CustomTabPanel
              key={"details"}
              value={currentTab}
              index={"details"}
            >
              <CaseDetails />
            </CustomTabPanel>
            <CustomTabPanel
              key={"workflow"}
              value={currentTab}
              index={"workflow"}
            >
              <></>
            </CustomTabPanel>
            <CustomTabPanel key={"logs"} value={currentTab} index={"logs"}>
              <></>
            </CustomTabPanel>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}

const InfoBox = ({ children }: { children: React.ReactNode }) => {
  return (
    <Box
      sx={{
        px: 1,
        py: 0.5,
        color: "#1F2A37",
        backgroundColor: "#F9FAFB",
        border: "1px solid #E5E7EB",
        borderRadius: "4px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 1,
      }}
    >
      {children}
    </Box>
  );
};
