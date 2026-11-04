import StatusChip from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import {
  STEP_COLORS,
  StepColor,
} from "@/Pages/UnitManagement/Workflow/statusColor.enum";
import { Avatar, Box, Grid, Stack, Typography } from "@mui/material";
import { formatLocalDateTime } from "@/utils/helpers/formatLocalDate";

type Props = { steps: any[] };

export default function TicketLogs({ steps }: Props) {
  return (
    <Box sx={{ backgroundColor: "#fff", borderRadius: "16px", p: 2 }}>
      <Typography fontWeight={700} fontSize={20} mb={2}>
        التسلسل الزمني للإجراءات
      </Typography>

      <Stack gap={1.5}>
        {steps.map((step) => (
          <Step key={step?.id} step={step} />
        ))}
      </Stack>
    </Box>
  );
}

const Step = ({ step }: { step: any }) => {
  const stepColor =
    STEP_COLORS[
      (step?.workflow_step?.status?.color?.value as StepColor) ?? "transparent"
    ];

  return (
    <Grid container py={1.5} px={2} spacing={2}>
      <Grid size={{ xs: 12, lg: 8 }}>
        <Stack direction="row">
          <Box
            display={"flex"}
            flexDirection="column"
            alignItems={"center"}
            mr={3}
          >
            <Box
              sx={{
                width: "40px",
                height: "40px",
                backgroundColor: stepColor.bgColor,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                p: 1,
              }}
            >
              <SvgColor
                src="/assets/images/icons/file-settings.svg"
                color={stepColor.color}
                width={20}
              />
            </Box>

            <Box
              sx={{
                width: "4px",
                height: "47px",
                backgroundColor: "#E5E7EB",
                mt: 0.5,
              }}
            />
          </Box>

          <Box sx={{ width: 1 }}>
            <Typography fontWeight={700} variant="h6" mb={1}>
              {step?.workflow_step?.title}
            </Typography>
            <Typography>
              {step?.comment === "approved"
                ? "تمت الموافقة على الطلب"
                : step?.comment}
            </Typography>
          </Box>
        </Stack>
      </Grid>

      <Grid size={{ xs: 12, lg: 4 }}>
        <Stack direction="row" gap={5}>
          <Stack direction="row" gap={1}>
            <Avatar
              src={step?.reviewer?.avatar?.url || ""}
              alt={step?.reviewer?.name}
              style={{ width: 40, height: 40 }}
            >
              {step?.reviewer?.name?.charAt(0)?.toUpperCase()}
            </Avatar>
            <Typography fontWeight={700} variant="body2">
              {step?.reviewer?.name}
            </Typography>
            {/* <Typography color="#1F2A37" variant="caption">
                  {position ?? "مدير الإدارة"}
                  </Typography> */}
          </Stack>

          <StatusChip
            status="custom"
            color={stepColor?.color}
            backgroundColor={stepColor?.bgColor}
            text={step?.workflow_step?.status?.name}
          />
        </Stack>
        <Stack direction="row" gap={1} alignItems={"center"} mt={2}>
          <img src="/assets/images/icons/calendar.svg" alt="" />
          <Typography fontWeight={700}>
            {formatLocalDateTime(step?.created_at)}
          </Typography>
        </Stack>
      </Grid>
    </Grid>
  );
};
