import CustomTable from "@/Components/CustomTable/CustomTable";
import ExportButton from "@/Components/ExportButton";
import { SvgColor } from "@/Components/SvgColor";
import { exportSalariesService, getSalariesService } from "@/services/salaries";

import { formatFilters } from "@/utils/helpers/formatFilters";
import useDebounce from "@/utils/hooks/useDebounce";
import { Box, Grid, IconButton, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import SalariesModal from "./SalariesModal";

export default function Salaries() {
  const [salariesOpen, setSalariesOpen] = useState(false);
  const [selectedSalaryId, setSelectedSalaryId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const [filters, setFilters] = useState<Record<string, any>>();
  const [search, setSearch] = useState<string>();
  const q = useDebounce(search);

  const closeSalaries = useCallback(() => {
    setSalariesOpen(false);
    setSelectedSalaryId(null);
  }, []);

  const openSalaries = useCallback((row: any) => {
    setSelectedSalaryId(row.id);
    setSalariesOpen(true);
  }, []);

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getSalariesService({
        page: currentPage,
        filters: formatFilters(filters),
        q,
      }),
    queryKey: ["get-salaries", currentPage, currentPage, q, filters],
  });

  const { main, monthly, meta } = data ?? {};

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
            open={salariesOpen}
            onClose={closeSalaries}
            salaryId={selectedSalaryId}
          />

          <CustomTable
            handlePageChange={setCurrentPage}
            isLoading={isLoading}
            rows={monthly}
            title="كشف الراتب"
            columns={[
              { key: "period.year", label: "السنة" },
              { key: "period.month", label: "الشهر" },
              { key: "amounts.net.formatted", label: "صافي الراتب" },
              {
                key: "actions",
                label: "الإجراءات",
                renderValue: (row) => (
                  <IconButton onClick={() => openSalaries(row)}>
                    <img src="/assets/images/icons/eye.svg" alt="" />
                  </IconButton>
                ),
              },
            ]}
            hasPagination
            totalPagesCount={meta?.last_page}
            page={currentPage}
            hasSearch
            filters={[
              {
                type: "date-range",
                label: "تاريخ النشر",
                children: [
                  { name: "published_at_from", label: "من" },
                  { name: "published_at_to", label: "إلى" },
                ],
              },
            ]}
            buttons={<ExportButton service={exportSalariesService} />}
            setFiltersValue={setFilters}
            filtersValue={filters}
            searchText={search}
            setSearchText={setSearch}
          />
        </div>
      </Box>
    </>
  );
}
