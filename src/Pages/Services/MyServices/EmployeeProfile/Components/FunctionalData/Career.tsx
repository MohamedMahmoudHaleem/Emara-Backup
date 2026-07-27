import { Box, Grid, Typography } from "@mui/material";

interface IJob {
  id: number;
  title: string;
  subtitle: string;
  color: string;
  from: string;
  to: string;
  bg: string;
  status: string;
}

type Props = { jobs: IJob[] };

const JobItem = ({ job }: { job: IJob }) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "flex-start",
        gap: 1,
        width: 1,
        mb: 2.5,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          height: 1,
        }}
      >
        <Box
          sx={{
            height: "48px",
            width: "48px",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            backgroundColor: "#F9FAFB",
            mb: 0.5,
          }}
        >
          <img src="/assets/images/icons/profile/briefcase.svg" alt="" />
        </Box>
        <Box
          sx={{
            height: 1,
            width: 4,
            backgroundColor: "#E5E7EB",
            flexGrow: 1,
            minHeight: "34px",
          }}
        />
      </Box>

      <Box
        sx={{
          borderRadius: "16px",
          py: 1.5,
          px: 2,
          backgroundColor: "#F3F4F6",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: 1,
          flexGrow: 1,
        }}
      >
        <Grid container width={1} spacing={2}>
          <Grid size={{ xs: 12, sm: 6, xl: 8 }}>
            <Box>
              <Typography fontWeight={700} sx={{ mb: 1 }}>
                {job.title}
              </Typography>

              <Typography variant="body2">{job.subtitle}</Typography>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, xl: 4 }}>
            <Box>
              <Typography
                fontWeight={700}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  mb: 1,
                }}
              >
                <img
                  src="/assets/images/icons/calendar.svg"
                  style={{ width: 20, height: 20 }}
                />
                {job.from} - {job.to}
              </Typography>

              <Box
                sx={{
                  bgcolor: job.bg,
                  color: job.color,
                  borderRadius: "9999px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1,
                  px: 2,
                  py: 0.5,
                }}
              >
                <Box
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    bgcolor: job.color,
                  }}
                />
                <Typography fontWeight={500}>{job.status}</Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default function Career({ jobs }: Props) {
  return (
    <Box sx={{ mt: 4 }}>
      <Typography
        component="h4"
        fontWeight={700}
        fontSize="20px"
        sx={{ mb: 2 }}
      >
        المسار الوظيفي
      </Typography>

      {jobs.map((job) => (
        <JobItem key={job?.id} job={job} />
      ))}
    </Box>
  );
}
