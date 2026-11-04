import Loader from "@/Components/Loader";
import SectionTitle from "@/Components/SectionTitle";
import {
  STEP_COLORS,
  StepColor,
} from "@/Pages/UnitManagement/Workflow/statusColor.enum";
import {
  showReviewTicketService,
  showReviewOfferingService,
} from "@/services/offerings/reviewerOfferings";
import { Avatar, Box, Grid, Stack, Tab, Tabs, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useParams } from "react-router-dom";
import TicketActions from "./TicketActions/TicketActions";
import TicketDetails from "./TicketDetails";
import TicketLogs from "./TicketLogs";
import TicketWorkflow from "./TicketWorkflow/TicketWorkflow";
import { IStep } from "@/Pages/UnitManagement/Workflow/WorkflowForm/WorkFlowGraph/types/graph.types";
import { formatLocalDate } from "@/utils/helpers/formatLocalDate";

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
      {value === index && <div>{children}</div>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

const tabs = [
  { label: "تفاصيل الطلب" },
  { label: "مسار العمل" },
  { label: "التسلسل الزمني للإجراءات" },
];

export default function ShowTicket() {
  const { ticketId, offeringId } = useParams();
  const [currentTab, setCurrentTab] = useState(0);

  const handleChange = (_: React.SyntheticEvent, newValue: number) => {
    setCurrentTab(newValue);
  };

  const { data: offering, isPending } = useQuery({
    queryFn: async () => offeringId && showReviewOfferingService({ offeringId }),
    queryKey: ["show-review-offering", offeringId],
    enabled: !!offeringId,
  });

  const { data, isLoading } = useQuery({
    queryFn: () =>
      ticketId && offeringId && showReviewTicketService({ id: ticketId, offeringId }),
    queryKey: ["show-review-ticket", offeringId, ticketId],
    enabled: !!ticketId && !!offeringId,
  });

  const statusColor =
    STEP_COLORS[data?.current_step?.status?.color?.value as StepColor];
  return (
    <Box>
      <SectionTitle title="إدارة ومتابعة الطلب" />

      <Box
        sx={{
          p: 2,
          backgroundColor: "#fff",
          borderRadius: "16px",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {isLoading ? (
          <Loader />
        ) : (
          <Box>
            <Stack direction="row" gap={1} mb={1.5}>
              <Typography fontWeight={700} fontSize={20}>
                عرض الطلب
              </Typography>

              <InfoBox>#{ticketId}</InfoBox>
              <InfoBox>
                <img src="/assets/images/icons/calendar.svg" alt="" />{" "}
                {formatLocalDate(data?.created_at)}
              </InfoBox>
            </Stack>
            <Stack direction="row" gap={2} mb={1.5} alignItems="center">
              <Stack direction="row" gap={0.5} alignItems="center">
                <Box
                  sx={{
                    borderRadius: "50%",
                    backgroundColor: statusColor?.color,
                    width: 8,
                    height: 8,
                  }}
                />
                <Typography>حالة الطلب الحالية</Typography>
              </Stack>

              <Box
                sx={{
                  backgroundColor: statusColor?.bgColor,
                  color: statusColor?.color,
                  border: `1px solid ${statusColor?.borderColor}`,
                  px: 1,
                  py: 0.5,
                  width: "fit-content",
                  borderRadius: 0.5,
                }}
              >
                <Typography>{data?.current_step?.status?.name}</Typography>
              </Box>
            </Stack>

            <Stack direction="row" gap={1}>
              <Avatar
                src={data?.employee?.avatar?.url || ""}
                alt={data?.employee?.name}
                style={{ width: 40, height: 40 }}
              >
                {data?.employee?.name?.charAt(0)?.toUpperCase()}
              </Avatar>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography fontWeight={700} variant="body2">
                  {data?.employee?.name}
                </Typography>
                {/* <Typography color="#1F2A37" variant="caption">
                  {position ?? "مدير الإدارة"}
                </Typography> */}
              </Box>
            </Stack>
          </Box>
        )}
        <TicketActions abilities={data?.abilities} />
      </Box>

      <Grid container spacing={2} mt={3}>
        <Grid size={{ xs: 12, md: 2 }}>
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
            {tabs?.map((tab, index) => (
              <Tab
                key={index}
                label={tab?.label}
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
        </Grid>
        <Grid size={{ xs: 12, md: 10 }}>
          <CustomTabPanel value={currentTab} index={0}>
            {isLoading || isPending ? (
              <Loader />
            ) : (
              <TicketDetails
                inputs={offering?.data?.form?.inputs}
                ticketData={data}
              />
            )}
          </CustomTabPanel>
          <CustomTabPanel value={currentTab} index={1}>
            <TicketWorkflow
              steps={data?.workflow?.steps?.map((step: IStep) => ({
                ...step,
                isCurrentStep: step?.id === data?.current_step?.id,
              }))}
            />
          </CustomTabPanel>
          <CustomTabPanel value={currentTab} index={2}>
            <TicketLogs steps={data?.steps} />
          </CustomTabPanel>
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
