import CustomCard from "@/Components/CustomCard";
import CustomTable from "@/Components/CustomTable/CustomTable";
import Loader from "@/Components/Loader";
import SectionTitle from "@/Components/SectionTitle";
import StatusChip from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import {
  getReviewerTicketsService,
  showReviewOfferingService,
} from "@/services/offerings/reviewerOfferings";
import { formatFilters } from "@/utils/helpers/formatFilters";
import { Box, Grid, IconButton } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { formatLocalDate } from "@/utils/helpers/formatLocalDate";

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
  const { offeringId } = useParams();
  const { enums } = useEnums();

  const { data: offering, isLoading } = useQuery({
    queryFn: async () => offeringId && showReviewOfferingService({ offeringId }),
    queryKey: ["show-review-offering", offeringId],
    enabled: !!offeringId,
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, any>>();


  const { data: tickets, isPending } = useQuery({
    queryFn: async () =>
      offeringId &&
      getReviewerTicketsService({
        page: currentPage,
        offeringId,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-review-tickets", currentPage, filters],
    enabled: !!offeringId,
  });

  return (
    <Box>
      <SectionTitle title={`إدارة ومتابعة طلبات ${offering?.data?.title}`} />
      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {ticketsCounts.map((item) => (
          <Grid size={{ xs: 12, md: 6, lg: 3 }} key={item.title}>
            <CustomCard
              count={offering?.counts?.[item?.key] || 0}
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
              renderValue: (row) => formatLocalDate(row?.created_at),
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
                <Link to={`/review-offerings/${offeringId}/${row?.id}`}>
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
              options: enums?.offerings?.tickets?.status,
            },
          ]}
          setFiltersValue={setFilters}
          filtersValue={filters}
          rows={tickets?.data || []}
          isLoading={isLoading}
          hasPagination
          totalPagesCount={tickets?.meta?.last_page}
          totalItems={tickets?.meta?.total}
          perPage={tickets?.meta?.per_page}
          handlePageChange={setCurrentPage}
          page={currentPage}
        />
      )}
    </Box>
  );
}
