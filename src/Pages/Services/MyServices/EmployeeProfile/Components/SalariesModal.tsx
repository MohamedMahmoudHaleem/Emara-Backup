import { Box, Grid, Typography } from "@mui/material";
import CustomModal from "../../../../../Components/CustomModal";

type Props = { open: boolean; onClose: () => void };

export default function SalariesModal({ open, onClose }: Props) {
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="عرض تفاصيل الراتب"
      icon={<img src="/assets/images/icons/file.svg" alt="" />}
    >
      <Box sx={{ pt: "3rem", pb: "1rem" }}>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <Box>
              <Typography sx={{ fontSize: "14px", color: "#384250" }}>
                السنة
              </Typography>
              <Typography
                sx={{
                  fontSize: "24px",
                  color: "#161616",
                  fontWeight: "700",
                  pt: ".2rem",
                  pb: "1.4rem",
                  display: "flex",
                  gap: ".2rem",
                }}
              >
                2025
              </Typography>

              <Typography sx={{ fontSize: "14px", color: "#384250" }}>
                الراتب الأساسي
              </Typography>
              <Typography
                sx={{
                  fontSize: "24px",
                  color: "#161616",
                  fontWeight: "700",
                  pt: ".2rem",
                  pb: "1.4rem",
                  display: "flex",
                  gap: ".2rem",
                }}
              >
                30,000
                <img src={"/assets/images/icons/SAR.svg"} alt="PDF" />
              </Typography>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <Box>
              <Typography sx={{ fontSize: "14px", color: "#384250" }}>
                الشهر
              </Typography>
              <Typography
                sx={{
                  fontSize: "24px",
                  color: "#161616",
                  fontWeight: "700",
                  pt: ".2rem",
                  pb: "1.4rem",
                  display: "flex",
                  gap: ".2rem",
                }}
              >
                10
              </Typography>
              <Typography sx={{ fontSize: "14px", color: "#384250" }}>
                بدل النقل
              </Typography>
              <Typography
                sx={{
                  fontSize: "24px",
                  color: "#161616",
                  fontWeight: "700",
                  pt: ".2rem",
                  pb: "1.4rem",
                  display: "flex",
                  gap: ".2rem",
                }}
              >
                1,000
                <img src={"/assets/images/icons/SAR.svg"} alt="PDF" />
              </Typography>
            </Box>
          </Grid>
        </Grid>
        <Box sx={{ borderTop: "1px solid #D2D6DB" }} />
        <Grid container spacing={2} sx={{ pt: 3 }}>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <Box>
              <Typography sx={{ fontSize: "14px", color: "#384250" }}>
                الإستقطاع للراتب
              </Typography>
              <Typography
                sx={{
                  fontSize: "24px",
                  color: "#161616",
                  fontWeight: "700",
                  pt: ".2rem",
                  pb: "1.4rem",
                  display: "flex",
                  gap: ".2rem",
                }}
              >
                0
              </Typography>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <Box>
              <Typography sx={{ fontSize: "14px", color: "#384250" }}>
                صافي الراتب
              </Typography>
              <Typography
                sx={{
                  fontSize: "24px",
                  color: "#161616",
                  fontWeight: "700",
                  pt: ".2rem",
                  pb: "1.4rem",
                  display: "flex",
                  gap: ".2rem",
                }}
              >
                29,000
                <img src={"/assets/images/icons/SAR.svg"} alt="PDF" />
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </CustomModal>
  );
}
