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
import CustomTable from "@Components/CustomTable/CustomTable";
import StatusChip from "@Components/StatusChip";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { DemoContainer, DemoItem } from "@mui/x-date-pickers/internals/demo";
import { useQuery } from "@tanstack/react-query";
import { ar } from "date-fns/locale/ar";
import { useMemo, useState } from "react";
import { getArabicDate } from "@/utils/helpers/convertDate";

export default function Vacations() {
  const [currentPage, setCurrentPage] = useState(1);

  const [residence, setResidence] = useState("");

  const handleChangeResidence = (event: SelectChangeEvent) => {
    setResidence(event.target.value as string);
  };
  const { data: leavesData, isLoading } = useQuery({
    queryFn: async () =>
      getLeavesService({
        page: currentPage,
      }),
    queryKey: ["get-leaves", currentPage],
  });
  const { data: scheduledLeavesData } = useQuery({
    queryFn: async () =>
      getScheduleLeavesService({
        page: currentPage,
      }),
    queryKey: ["get-scheduled-leaves", currentPage],
  });

  interface RewardItem {
    title: string;
    availableBalance: string;
    balanceUsed: string;
    totalBalance: string;
  }

  const rewardsData = useMemo<RewardItem[]>(() => {
    const candidateBalance =
      (leavesData as any)?.data?.balance ??
      (leavesData as any)?.data?.balances ??
      (leavesData as any)?.data?.leave_balance ??
      (leavesData as any)?.data?.leaves_balance;

    if (!candidateBalance) return [];

    const mapEntry = (
      entry:
        | {
            type?: { label?: string };
            days?: { total?: number; used?: number; remaining?: number };
          }
        | undefined,
      fallbackTitle: string
    ): RewardItem => ({
      title: entry?.type?.label ?? fallbackTitle,
      availableBalance: String(entry?.days?.remaining ?? 0),
      balanceUsed: String(entry?.days?.used ?? 0),
      totalBalance: String(entry?.days?.total ?? 0),
    });

    return [
      mapEntry(candidateBalance.annual, "إجازة سنوية"),
      mapEntry(candidateBalance.sick, "إجازة مرضية"),
      mapEntry(candidateBalance.emergency, "إجازة طارئة"),
    ];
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

        {/* <IconButton
          style={{
            background: "#1B8354",
            color: "#fff",
            textDecoration: "none",
            fontWeight: "500",
            display: "flex",
            alignItems: "center",
            gap: ".5rem",
            borderRadius: "4px",
            padding: "10px 16px",
          }}
          onClick={openAddNewVacation}
        >
          <img
            style={{ marginTop: ".3rem" }}
            src={`/assets/images/icons/plus.svg`}
            alt=""
            width={16}
          />{" "}
          طلب إجازة جديدة
        </IconButton> */}
      </Box>
      {/* <AddNewVacationModal open={newVacation} onClose={closeAddNewVacation} /> */}

      {/* --------------------------------------- */}
      <Box>
        <Grid container spacing={2}>
          {rewardsData.map((item, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
              <VacationsCard {...item} />
            </Grid>
          ))}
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
                <DemoContainer components={["DateCalendar", "DateCalendar"]}>
                  <DemoItem>
                    <DateCalendar defaultValue={new Date("2022-04-17")} />
                  </DemoItem>
                </DemoContainer>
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
                  sx={{
                    width: "32px",
                    height: "32px",
                    border: "solid 1px #D2D6DB",
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <SvgColor src="/assets/images/icons/arrow.svg" width={12} />
                </Box>
                <Box
                  sx={{
                    transform: "rotate(180deg)",
                    width: "32px",
                    height: "32px",
                    border: "solid 1px #D2D6DB",
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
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

              // {
              //   key: "actions",
              //   label: "الإجراءات",
              //   renderValue: () => (
              //     <>
              //       <IconButton onClick={openNews}>
              //         <img
              //           src="/assets/images/icons/eye.svg"
              //           width={16}
              //           alt=""
              //         />
              //       </IconButton>
              //       <IconButton>
              //         <SvgColor
              //           color="#000"
              //           width={16}
              //           src="/assets/images/icons/pen.svg"
              //         />
              //       </IconButton>
              //       <IconButton>
              //         <img
              //           src="/assets/images/icons/delete.svg"
              //           width={16}
              //           alt=""
              //         />
              //       </IconButton>
              //     </>
              //   ),
              // },
            ]}
            rows={leavesData?.data.leaves || []}
            hasPagination={true}
            totalPagesCount={leavesData?.meta?.last_page}
            page={currentPage}
            handlePageChange={setCurrentPage}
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
