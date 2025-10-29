import { Box, Grid, Typography } from "@mui/material";
import CustomModal from "../../../../../Components/CustomModal";

type Props = { open: boolean; onClose: () => void };

export default function AllowancesBonusesModal({ open, onClose }: Props) {
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="عرض تفاصيل البدل"
      icon={<img src="/assets/images/icons/file.svg" alt="" />}
    >
      <Box sx={{ pt: "3rem", pb: "1rem" }}>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <Box>
              <Typography sx={{ fontSize: "14px", color: "#384250" }}>
                اسم البدل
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
                بدل السكن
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
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <Box>
              <Typography sx={{ fontSize: "14px", color: "#384250" }}>
                قيمة البدل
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
             <Grid size={{ xs: 12, sm: 6, md: 6 }}>
            <Box>
              <Typography sx={{ fontSize: "14px", color: "#384250" }}>
                الإستقطاع للراتب
              </Typography>
              
                 <Typography
                  sx={{
                    fontSize: "14px",
                    color: "#085D3A",
                    fontWeight: "500",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: ".4rem",
                    my: ".4rem",
                    bgcolor: "#ECFDF3",
                    borderRadius: "999px",
                    py: ".3rem",
                    px: "1rem",
               
                  }}
                >
                  <Typography
                    sx={{
                      bgcolor: "#085D3A",
                      width: "10px",
                      height: "10px",
                      borderRadius: "100px",
                    }}
                  ></Typography>
                 نشط
                </Typography>
            </Box>
          </Grid>
        </Grid>
       
      </Box>
    </CustomModal>
  );
}
