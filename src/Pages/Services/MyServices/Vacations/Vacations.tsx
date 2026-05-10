import BreadCrumbs from "@Components/BreadCrumbs";
import { Box, Grid, Typography } from "@mui/material";
import VacationsCard from "./Components/VacationsCard";

import Loader from "@/Components/Loader";
import { downloadFile } from "@/services/downloadFile";
import { exportLeavesService, getLeavesService } from "@/services/leaves";
import useToaster from "@/utils/hooks/useSnackbar";
import arLocale from "@fullcalendar/core/locales/ar-sa";
import dayGridPlugin from "@fullcalendar/daygrid";
import FullCalendar from "@fullcalendar/react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

function vacationToEvent(item: any) {
  const endDate = new Date(item.ended_at.date);
  endDate.setDate(endDate.getDate() + 1);

  return {
    id: item.reference_id,
    title: `${item.type} (${item.state})`,
    start: item.started_at.date,
    end: endDate.toISOString().split("T")[0],
    allDay: true,
    extendedProps: {
      ...item,
    },
  };
}

export default function Vacations() {
  const toast = useToaster();
  const { data, isLoading } = useQuery({
    queryFn: getLeavesService,
    queryKey: ["get-leaves"],
  });

  const leavesData = useMemo(() => {
    return data?.data ?? {};
  }, [data?.data]);

  const vacations = useMemo(
    () => data?.data?.entries?.all?.map((entry: any) => vacationToEvent(entry)),
    [data?.data?.entries?.all],
  );

  const { mutate, isPending } = useMutation({
    mutationFn: async () =>
      await downloadFile({
        service: () => exportLeavesService(),
        name: new Date().toISOString() + ".xlsx",
      }),
    onSuccess: () => {
      toast.success({
        title: "التحميل",
        msg: "تم التحميل بنجاح",
      });
    },
    onError: (error) => {
      console.error(error);
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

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

      {isLoading ? (
        <Loader />
      ) : (
        <>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <VacationsCard
                title={leavesData?.balances?.normal?.label ?? "إجازة سنوية"}
                availableBalance={String(
                  leavesData?.balances?.normal?.remaining ?? 0,
                )}
                balanceUsed={String(leavesData?.balances?.normal?.used ?? 0)}
                totalBalance={String(leavesData?.balances?.normal?.total ?? 0)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <VacationsCard
                title={leavesData?.balances?.medical?.label ?? "إجازة مرضية"}
                availableBalance={String(
                  leavesData?.balances?.medical?.remaining ?? 0,
                )}
                balanceUsed={String(leavesData?.balances?.medical?.used ?? 0)}
                totalBalance={String(leavesData?.balances?.medical?.total ?? 0)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <VacationsCard
                title={
                  leavesData?.balances?.exceptional?.label ?? "إجازة طارئة"
                }
                availableBalance={String(
                  leavesData?.balances?.exceptional?.remaining ?? 0,
                )}
                balanceUsed={String(
                  leavesData?.balances?.exceptional?.used ?? 0,
                )}
                totalBalance={String(
                  leavesData?.balances?.exceptional?.total ?? 0,
                )}
              />
            </Grid>
          </Grid>

          <Box sx={{ mt: 5 }}>
            <FullCalendar
              plugins={[dayGridPlugin]}
              initialView="dayGridMonth"
              locale={arLocale}
              timeZone="local"
              height={"85dvh"}
              events={vacations ?? []}
              customButtons={{
                export: {
                  click: () => !isPending && mutate(),
                  text: !isPending ? "تصدير" : "جاري التصدير",
                },
              }}
              headerToolbar={{
                left: "export today prev,next",
                right: "title",
              }}
            />
          </Box>
        </>
      )}
    </>
  );
}
