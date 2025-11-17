import BreadCrumbs from "@Components/BreadCrumbs";
import {
  Box,
  Button,
  FormControl,
  Grid,
  MenuItem,
  Select,
  Typography,
  type SelectChangeEvent,
} from "@mui/material";
import VacationsCard from "./Components/VacationsCard";

import { getLeavesService, getScheduleLeavesService } from "@/services/leaves";
import { formatFilters } from "@/utils/helpers/formatFilters";
import { getArabicDate } from "@/utils/helpers/getArabicDate";
import CustomTable from "@Components/CustomTable/CustomTable";
import StatusChip from "@Components/StatusChip";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { useQuery } from "@tanstack/react-query";
import { ar } from "date-fns/locale/ar";
import { useMemo, useState } from "react";

export default function Vacations() {
  const [currentPage, setCurrentPage] = useState(1);
  const [currentSchedulePage, setCurrentSchedulePage] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [residence, setResidence] = useState("");
  const [filters, setFilters] = useState<Record<string, any>>();

  const formattedDate = selectedDate
    ?.toLocaleDateString("en-GB", {
      year: "numeric",
      month: "numeric",
      day: "numeric",
    })
    .split("/")
    .reverse()
    .join("-");

  const handleChangeResidence = (event: SelectChangeEvent) => {
    setResidence(event.target.value as string);
  };

  const { data: leavesData, isLoading } = useQuery({
    queryFn: async () =>
      getLeavesService({
        page: currentPage,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-leaves", currentPage, filters],
  });

  const { data: scheduledLeavesData } = useQuery({
    queryFn: async () =>
      getScheduleLeavesService({
        page: currentSchedulePage,
        started_at_from: formattedDate,
        started_at_to: formattedDate,
        per_page: 3,
      }),
    queryKey: ["get-scheduled-leaves", currentSchedulePage, formattedDate],
  });

  const candidateBalance = useMemo(() => {
    return leavesData?.data?.balances ?? {};
  }, [leavesData]);

  return (
    <>
      <BreadCrumbs
        crumbs={[{ name: "الرئيسية", path: "/" }, { name: "الإجازات" }]}
      />
      <Box
        sx={{
          justifyContent: "space-between",
          display: "flex",
          alignItems: "center",
          mt: "2rem",
          mb: "1.5rem",
        }}
      >
        <Box>
          <Typography
            component="h1"
            sx={{
              fontSize: "18px",
              color: "#161616",
              fontWeight: "700",
              p: "0",
              m: "0",
            }}
          >
            الإجازات
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "#384250",
              mt: ".2rem",
            }}
          >
            تقديم ومتابعة طلبات الإجازات ورصيد الإجازات المتاح
          </Typography>
        </Box>
      </Box>

      <Box>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <VacationsCard
              title={candidateBalance?.annual?.type?.label ?? "إجازة سنوية"}
              availableBalance={String(
                candidateBalance?.annual?.days?.remaining ?? 0
              )}
              balanceUsed={String(candidateBalance?.annual?.days?.used ?? 0)}
              totalBalance={String(candidateBalance?.annual?.days?.total ?? 0)}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <VacationsCard
              title={candidateBalance?.sick?.type?.label ?? "إجازة مرضية"}
              availableBalance={String(
                candidateBalance?.sick?.days?.remaining ?? 0
              )}
              balanceUsed={String(candidateBalance?.sick?.days?.used ?? 0)}
              totalBalance={String(candidateBalance?.sick?.days?.total ?? 0)}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <VacationsCard
              title={candidateBalance?.emergency?.type?.label ?? "إجازة طارئة"}
              availableBalance={String(
                candidateBalance?.emergency?.days?.remaining ?? 0
              )}
              balanceUsed={String(candidateBalance?.emergency?.days?.used ?? 0)}
              totalBalance={String(
                candidateBalance?.emergency?.days?.total ?? 0
              )}
            />
          </Grid>
        </Grid>
      </Box>
      {/* --------------------------------------- */}

      <Box sx={{ my: 5 }}>
        <Typography
          component="h1"
          sx={{
            fontSize: "18px",
            color: "#161616",
            fontWeight: "700",
            p: "0",
            m: "0",
          }}
        >
          التقويم السنوي
        </Typography>

        <Grid container spacing={2} sx={{ my: "2rem" }}>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Box sx={{ width: "100%" }}>
              <LocalizationProvider
                dateAdapter={AdapterDateFns}
                adapterLocale={ar}
              >
                <Button
                  onClick={() => {
                    setSelectedDate(null);
                    setCurrentSchedulePage(1);
                  }}
                >
                  <SvgColor src="/assets/images/icons/reset.svg" width={16} />
                  إعادة تعيين
                </Button>
                <DateCalendar
                  value={selectedDate}
                  onChange={(date) => {
                    setCurrentSchedulePage(1);
                    setSelectedDate(date);
                  }}
                />
              </LocalizationProvider>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 8 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  mt: "1.5rem",
                }}
              >
                <Typography
                  component="h1"
                  sx={{
                    fontSize: "16px",
                    color: "#161616",
                    fontWeight: "600",
                    p: "0",
                    m: "0",
                  }}
                >
                  الإجازات المجدولة{" "}
                </Typography>
                <Typography
                  component="h1"
                  sx={{
                    fontSize: "16px",
                    color: "#1F2A37",
                    fontWeight: "500",
                    p: "0",
                    m: "0",
                    width: "32px",
                    height: "32px",
                    border: "solid #E5E7EB 1px",
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {scheduledLeavesData?.data?.length ?? 0}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
                <Box
                  onClick={() =>
                    setCurrentSchedulePage(currentSchedulePage - 1)
                  }
                  sx={{
                    width: "32px",
                    height: "32px",
                    border: "solid 1px #D2D6DB",
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    pointerEvents: currentSchedulePage === 1 ? "none" : "auto",
                    opacity: currentSchedulePage === 1 ? 0.5 : 1,
                  }}
                >
                  <SvgColor src="/assets/images/icons/arrow.svg" width={12} />
                </Box>
                <Box
                  onClick={() =>
                    setCurrentSchedulePage(currentSchedulePage + 1)
                  }
                  sx={{
                    transform: "rotate(180deg)",
                    width: "32px",
                    height: "32px",
                    border: "solid 1px #D2D6DB",
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    pointerEvents:
                      currentSchedulePage ===
                      scheduledLeavesData?.meta?.last_page
                        ? "none"
                        : "auto",
                    opacity:
                      currentSchedulePage ===
                      scheduledLeavesData?.meta?.last_page
                        ? 0.5
                        : 1,
                  }}
                >
                  <SvgColor src="/assets/images/icons/arrow.svg" width={12} />
                </Box>
              </Box>
            </Box>
            <Grid container spacing={2} sx={{ mt: "1rem" }}>
              {(scheduledLeavesData?.data ?? []).map(
                (leave: any, index: number) => (
                  <Grid key={index} size={{ xs: 12, sm: 12, md: 12 }}>
                    <Box
                      sx={{
                        bgcolor: "#F9FAFB",
                        p: "20px",
                        borderRadius: "16px",
                        width: "100%",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <Box>
                          <Typography
                            sx={{
                              fontSize: "18px",
                              color: "#1F2A37",
                              fontWeight: "700",
                            }}
                          >
                            {leave?.type?.label ?? "—"}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "16px",
                              color: "#1F2A37",
                              fontWeight: "400",
                              display: "flex",
                              alignItems: "center",
                              gap: ".5rem",
                              mt: ".4rem",
                            }}
                          >
                            <SvgColor
                              color="#000"
                              width={15.5}
                              src="/assets/images/icons/calendar.svg"
                            />
                            {`${getArabicDate(
                              leave?.started_at?.string ?? ""
                            )} : ${getArabicDate(
                              leave?.ended_at?.string ?? ""
                            )}`}
                          </Typography>
                        </Box>
                        <StatusChip
                          status={
                            (leave?.status?.value as any) ?? "underReview"
                          }
                          color={leave?.status?.style?.color}
                          backgroundColor={leave?.status?.style?.background}
                          text={leave?.status?.label}
                        />
                      </Box>
                    </Box>
                  </Grid>
                )
              )}
            </Grid>
          </Grid>
        </Grid>
      </Box>
      {/* --------------------------------------- */}

      <Box sx={{ mt: 5 }}>
        <div>
          {/* <LeaveDetailsModal open={newsOpen} onClose={closeNews} /> */}

          <CustomTable
            isLoading={isLoading}
            title="كشف الإجازات"
            columns={[
              { key: "id", label: "رقم الطلب" },
              {
                key: "created_at.string",
                label: "تاريخ الطلب",
                renderValue: (row: any) => getArabicDate(row.created_at.string),
              },
              { key: "type.label", label: "نوع الإجازة" },
              { key: "days_count", label: "مدة الإجازة" },
              {
                key: "started_at.string",
                label: "تاريخ بداية الإجازة",
                renderValue: (row: any) => getArabicDate(row.started_at.string),
              },
              {
                key: "ended_at.string",
                label: "تاريخ إنتهاء الإجازة",
                renderValue: (row: any) => getArabicDate(row.ended_at.string),
              },
              {
                key: "status.label",
                label: "حالة الطلب",
                renderValue: (row: any) => (
                  <StatusChip
                    status={row.status.label}
                    color={row.status?.style?.color}
                    backgroundColor={row.status?.style?.background}
                    text={row.status.label}
                  />
                ),
              },
            ]}
            rows={leavesData?.data.leaves || []}
            hasPagination={true}
            totalPagesCount={leavesData?.meta?.last_page}
            page={currentPage}
            handlePageChange={setCurrentPage}
            hasSearch
            filters={[
              { name: "days_count", label: "مدة الإجازة", type: "number" },
              {
                name: "started_at",
                label: "تاريخ بداية الإجازة",
                type: "date",
              },
            ]}
            setFiltersValue={setFilters}
            filtersValue={filters}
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
                    <MenuItem value={10}> الخبر 1</MenuItem>
                    <MenuItem value={20}> الخبر 2</MenuItem>
                    <MenuItem value={30}> الخبر 3</MenuItem>
                  </Select>
                </FormControl>

                <Button
                  sx={{ bgcolor: "#0D121C", color: "#fff", minWidth: "170px" }}
                >
                  <SvgColor
                    src="/assets/images/icons/download.svg"
                    color="#fff"
                    width={15.5}
                  />
                  تحميل كشف الإجازات
                </Button>
              </>
            }
          />
        </div>
      </Box>
    </>
  );
}
