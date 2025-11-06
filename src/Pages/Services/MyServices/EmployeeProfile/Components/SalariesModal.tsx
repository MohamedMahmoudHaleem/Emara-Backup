import CustomModal from "@/Components/CustomModal";
import { getSalaryDetailsService } from "@/services/salaries";
import { Box, Grid, Typography, CircularProgress } from "@mui/material";
import { useQuery } from "@tanstack/react-query";

type Props = {
  open: boolean;
  onClose: () => void;
  salaryId: number | null;
};

export default function SalariesModal({ open, onClose, salaryId }: Props) {
  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ["salary-details", salaryId],
    queryFn: async () => {
      if (!salaryId) return null;
      const res = await getSalaryDetailsService(salaryId);
      return res?.data || res;
    },
    enabled: !!salaryId,
  });

  // حساب الاستقطاع بأمان
  const deduction =
    (data?.amounts?.basic?.riyal || 0) +
    (data?.amounts?.adjustments?.riyal || 0) -
    (data?.amounts?.net?.riyal || 0);

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="عرض تفاصيل الراتب"
      icon={<img src="/assets/images/icons/file.svg" alt="" />}
    >
      {/* حالة التحميل */}
      {isLoading && (
        <Box sx={{ textAlign: "center", py: 5 }}>
          <CircularProgress />
          <Typography sx={{ mt: 2 }}>جاري تحميل البيانات...</Typography>
        </Box>
      )}

      {/* حالة الخطأ */}
      {isError && (
        <Box sx={{ textAlign: "center", py: 5 }}>
          <Typography color="error">حدث خطأ أثناء تحميل البيانات</Typography>
        </Box>
      )}

      {/* حالة لا توجد بيانات */}
      {isSuccess && !data && (
        <Box sx={{ textAlign: "center", py: 5 }}>
          <Typography>لا توجد بيانات لعرضها</Typography>
        </Box>
      )}

      {/* حالة النجاح */}
      {isSuccess && data && (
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
                  {data?.period?.year}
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
                  {data?.amounts?.basic?.riyal?.toLocaleString("ar-SA")}
                  <img src={"/assets/images/icons/SAR.svg"} alt="SAR" />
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
                  {data?.period?.month}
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
                  {data?.amounts?.adjustments?.riyal?.toLocaleString("ar-SA")}
                  <img src={"/assets/images/icons/SAR.svg"} alt="SAR" />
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
                  {deduction.toLocaleString("ar-SA")}
                  <img src={"/assets/images/icons/SAR.svg"} alt="SAR" />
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
                  {data?.amounts?.net?.riyal?.toLocaleString("ar-SA")}
                  <img src={"/assets/images/icons/SAR.svg"} alt="SAR" />
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>
      )}
    </CustomModal>
  );
}
