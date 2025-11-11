import CustomTable from "@/Components/CustomTable/CustomTable";
import { SvgColor } from "@/Components/SvgColor";
import { getSalariesService } from "@/services/salaries";
import {
  Box,
  Button,
  FormControl,
  Grid,
  IconButton,
  MenuItem,
  Select,
  Typography,
  type SelectChangeEvent,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import SalariesModal from "./SalariesModal";

export default function Salaries() {
  const [newsOpen, setNewsOpen] = useState(false);
  const [selectedSalaryId, setSelectedSalaryId] = useState<number | null>(null);
  const [residence, setResidence] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const handleChangeResidence = (event: SelectChangeEvent) => {
    setResidence(event.target.value as string);
  };

  const closeNews = useCallback(() => {
    setNewsOpen(false);
    setSelectedSalaryId(null);
  }, []);

  const openNews = useCallback((row: any) => {
    setSelectedSalaryId(row.id);
    setNewsOpen(true);
  }, []);

  // 🟩 جلب قائمة المرتبات (monthly)
  const { data, isLoading } = useQuery({
    queryFn: async () => getSalariesService({ page: currentPage }),
    queryKey: ["get-salaries", currentPage],
  });

  const main = data?.data?.main;

  // ✅ تحويل بيانات الـ API إلى Rows جاهزة للجدول
  const rows =
    data?.data?.monthly?.map((item: any) => ({
      id: item.id,
      year: item.period.year,
      month: item.period.month,
      net_salary: item.amounts.net.formatted,
    })) || [];

  return (
    <>
      <Box
        sx={{
          bgcolor: "bg.secondary",
          p: "24px",
          borderRadius: "16px",
        }}
      >
        <Box
          sx={{
            mt: 2,
            mb: 0,
            display: "flex",
            gap: "1rem",
          }}
        >
          <Box
            sx={{
              bgcolor: "#fff",
              width: "40px",
              height: "40px",
              borderRadius: "100px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <img
              style={{ marginTop: ".3rem" }}
              src={`/assets/images/icons/money.svg`}
              alt=""
            />
          </Box>
          <Box>
            <Typography
              component="h4"
              sx={{
                fontWeight: 700,
                fontSize: "18px",
                color: "#161616",
                mb: 1,
              }}
            >
              معلومات الراتب
            </Typography>
            <Typography sx={{ color: "#384250", fontSize: "14px", mb: 3 }}>
              معلومات الراتب الخاصة بالموظف{" "}
            </Typography>
          </Box>
        </Box>
        <Box>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Box>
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
                  {main?.amounts?.basic?.riyal?.toLocaleString("ar-SA") || "—"}

                  <img src={"/assets/images/icons/SAR.svg"} alt="PDF" />
                </Typography>
                <Typography
                  sx={{ fontSize: "14px", color: "#384250", fontWeight: "700" }}
                >
                  شهادة التعريف بالراتب
                </Typography>
              </Box>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Box>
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
                  {main?.amounts?.adjustments?.riyal?.toLocaleString("ar-SA") ||
                    "—"}
                  <img src={"/assets/images/icons/SAR.svg"} alt="PDF" />
                </Typography>
                <Typography
                  sx={{ fontSize: "14px", color: "#384250", fontWeight: "700" }}
                >
                  شهادة التعريف بالراتب
                </Typography>
              </Box>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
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
                  {main?.amounts?.net?.riyal?.toLocaleString("ar-SA") || "—"}
                  <img src={"/assets/images/icons/SAR.svg"} alt="PDF" />
                </Typography>
                <Typography
                  sx={{
                    fontSize: "14px",
                    color: "#1B8354",
                    fontWeight: "700",
                    display: "flex",
                    gap: ".4rem",
                  }}
                >
                  <SvgColor
                    src="/assets/images/icons/download.svg"
                    color="#1B8354"
                  />
                  تحميل شهادة تعريف الراتب
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Box>

      <Box sx={{ mt: 5 }}>
        <div>
          <SalariesModal
            open={newsOpen}
            onClose={closeNews}
            salaryId={selectedSalaryId}
          />

          <CustomTable
            handlePageChange={setCurrentPage}
            isLoading={isLoading}
            rows={rows}
            title="كشف الراتب"
            columns={[
              { key: "year", label: "السنة" },
              { key: "month", label: "الشهر" },
              { key: "net_salary", label: "صافي الراتب" },
              {
                key: "actions",
                label: "الإجراءات",
                renderValue: (row) => (
                  <IconButton onClick={() => openNews(row)}>
                    <img src="/assets/images/icons/eye.svg" alt="" />
                  </IconButton>
                ),
              },
            ]}
            hasPagination
            totalPagesCount={data?.meta?.last_page}
            page={currentPage}
            hasSearch
            filters={"filters"}
            buttons={
              <>
                <FormControl fullWidth>
                  <Select
                    id="residence-select"
                    value={residence}
                    onChange={handleChangeResidence}
                    displayEmpty
                  >
                    <MenuItem value="">
                      <em
                        style={{
                          color: "#9e9e9e",
                          display: "flex",
                          alignItems: "center",
                          gap: ".5rem",
                        }}
                      >
                        <img src="/assets/images/icons/arrow-c.svg" alt="" />
                        تصدير كـ
                      </em>
                    </MenuItem>
                    <MenuItem value="pdf">PDF</MenuItem>
                    <MenuItem value="excel">Excel</MenuItem>
                  </Select>
                </FormControl>

                <Button
                  sx={{ bgcolor: "#0D121C", color: "#fff", minWidth: "160px" }}
                >
                  <SvgColor
                    src="/assets/images/icons/download.svg"
                    color="#fff"
                    width={15.5}
                  />
                  تحميل كشف الراتب
                </Button>
              </>
            }
          />
        </div>
      </Box>
    </>
  );
}
