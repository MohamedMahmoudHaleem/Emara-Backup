import CustomCard from "@/Components/CustomCard";
import CustomTable from "@/Components/CustomTable/CustomTable";
import Loader from "@/Components/Loader";
import SectionTitle from "@/Components/SectionTitle";
import StatusChip from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import {
  getReviewerCasesService,
  showReviewTicketService,
} from "@/services/tickets/reviewTickets";
import { formatFilters } from "@/utils/helpers/formatFilters";
import { Box, Grid, IconButton } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";

const ticketsCounts = [
  {
    key: "total",
    title: "إجمالي الطلبات",
    icon: "/assets/images/icons/files.svg",
    iconBgColor: "#EFF8FF",
    iconColor: "#175cd3 ",
  },
  {
    key: "processing",
    title: "الطلبات قيد المراجعة",
    icon: "/assets/images/icons/reload.svg",
    iconBgColor: "#FFFAEB",
    iconColor: "#b54708",
  },
  {
    key: "approved",
    title: "الطلبات المعتمدة",
    icon: "/assets/images/icons/correct-circle.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
  {
    key: "rejected",
    title: "الطلبات المرفوضة",
    icon: "/assets/images/icons/cancel-circle.svg",
    iconBgColor: "#FEF3F2",
    iconColor: "#B42318",
  },
];

export default function ReviewTickets() {
  const { ticketId } = useParams();
  const { enums } = useEnums();

  const { data: ticket, isLoading } = useQuery({
    queryFn: async () => ticketId && showReviewTicketService({ ticketId }),
    queryKey: ["show-review-ticket"],
    enabled: !!ticketId,
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, any>>();


  const { data: cases, isPending } = useQuery({
    queryFn: async () =>
      ticketId &&
      getReviewerCasesService({
        page: currentPage,
        ticketId,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-review-cases", currentPage, filters],
    enabled: !!ticketId,
  });

  return (
    <Box>
      <SectionTitle title={`إدارة ومتابعة طلبات ${ticket?.data?.title}`} />
      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {ticketsCounts.map((item) => (
          <Grid size={{ xs: 12, md: 6, lg: 3 }} key={item.title}>
            <CustomCard
              count={ticket?.counts?.[item?.key] || 0}
              title={item.title}
              icon={item.icon}
              isLoading={isLoading}
              iconColor={item?.iconColor}
              iconBgColor={item?.iconBgColor}
            />
          </Grid>
        ))}
      </Grid>

      {isPending ? (
        <Loader />
      ) : (
        <CustomTable
          emptyState={{
            title: "لا توجد طلبات حتى الآن",
            subtitle: "لم تقم بإضافة أي طلب بعد. يُمكنك إضافة طلب جديد من هنا",
          }}
          title={"الطلبات"}
          columns={[
            { key: "id", label: "رقم الطلب" },
            {
              key: "created_at.human",
              label: "تاريخ الطلب",
              renderValue: (row) =>
                row?.created_at?.string &&
                new Date(row?.created_at?.string).toLocaleDateString("ar-SA"),
            },
            {
              key: "status.value",
              label: "حالة الطلب",
              renderValue: (row) => {
                return (
                  <StatusChip
                    status={row?.status?.value}
                    text={row?.status?.label}
                  />
                );
              },
            },
            {
              key: "actions",
              label: "الإجراءات",
              sx: { width: "1%", whiteSpace: "nowrap", minWidth: "100px" },
              renderValue: (row) => (
                <Link to={`/review-requests/${ticketId}/${row?.id}`}>
                  <IconButton sx={{ width: "32px", height: "32px" }}>
                    <SvgColor
                      src="/assets/images/icons/eye.svg"
                      color="black"
                      width={20}
                    />
                  </IconButton>
                </Link>
              ),
            },
          ]}
          filters={[
            {
              type: "date-range",
              label: "تاريخ الطلب",
              children: [
                { name: "created_at_from", label: "من" },
                { name: "created_at_to", label: "إلى" },
              ],
            },
            {
              name: "status",
              label: "حالة الطلب",
              type: "select",
              options: enums?.tickets?.cases?.status,
            },
          ]}
          setFiltersValue={setFilters}
          filtersValue={filters}
          rows={cases?.data || []}
          isLoading={isLoading}
          hasPagination
          totalPagesCount={cases?.meta?.last_page}
          totalItems={cases?.meta?.total}
          perPage={cases?.meta?.per_page}
          handlePageChange={setCurrentPage}
          page={currentPage}
        />
      )}
    </Box>
  );
}
