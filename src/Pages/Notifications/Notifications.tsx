import CustomCard from "@/Components/CustomCard";
import CustomToolTip from "@/Components/CustomToolTip";
import {
  getNotificationsData,
  toggleReadStatus,
} from "@/services/notifications";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useDebounce from "@/utils/hooks/useDebounce";
import CustomTable from "@Components/CustomTable/CustomTable";
import SectionTitle from "@Components/SectionTitle";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Grid, IconButton, Stack, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

const notificationCards = {
  total: {
    label: "إجمالي الإشعارات",
    icon: "/assets/images/icons/notification/total.svg",
    iconColor: "#175CD3",
    iconBgColor: "#EFF8FF",
  },
  unread: {
    icon: "/assets/images/icons/notification/unread.svg",
    label: "إشعارات غير مقروءة",
    iconColor: "#B54708",
    iconBgColor: "#FFFAEB",
  },
  read: {
    label: "إشعارات مقروءة",
    icon: "/assets/images/icons/notification/read.svg",
    iconColor: "#067647",
    iconBgColor: "#ECFDF3",
  },
};

export default function Notifications() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState<string>("");
  const q = useDebounce(search);
  const [filters, setFilters] = useState<Record<string, any>>();
  const [currentPage, setCurrentPage] = useState(1);

  const { data: notificationsData, isLoading } = useQuery({
    queryFn: async () =>
      getNotificationsData({
        page: currentPage,
        q,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-getNotificationsData", currentPage, q, filters],
  });

  const {
    mutate: toggle,
    isPending,
    variables,
  } = useMutation({
    mutationFn: toggleReadStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["get-getNotificationsData", currentPage],
      });
    },
  });

  const handleToggle = (id: string, isRead: boolean) => toggle({ id, isRead });

  return (
    <div>
      <SectionTitle title="متابعة الإشعارات والتحديثات الأخيرة" />

      <Grid container spacing={3} sx={{ pb: 4 }}>
        {Object.entries(notificationCards).map(
          ([key, { icon, label, iconBgColor, iconColor }]) => (
            <Grid key={key} size={{ xs: 12, md: 6, lg: 4 }}>
              <CustomCard
                isLoading={isLoading}
                title={label}
                count={notificationsData?.data?.counts[key]}
                icon={icon}
                iconBgColor={iconBgColor}
                iconColor={iconColor}
              />
            </Grid>
          ),
        )}
      </Grid>

      <CustomTable
        emptyState={{
          title: "لا توجد إشعارات حتى الآن",
          subtitle: "ستظهر إشعاراتك هنا فور وصولها",
        }}
        title="الإشعارات"
        columns={[
          {
            key: "message",
            label: "الإشعار",
            renderValue: (row) => (
              <Typography
                style={{
                  display: "-webkit-box",
                  WebkitLineClamp: 1,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {row.message as string}
              </Typography>
            ),
          },
          {
            key: "created_at.human",
            label: "التاريخ",
            nowrap: true,
            renderValue: (row) =>
              row?.created_at?.string &&
              new Date(row?.created_at?.string).toLocaleDateString("ar-SA"),
          },

          {
            key: "actions",
            label: "الإجراءات",
            sx: { width: "1%", whiteSpace: "nowrap", minWidth: "100px" },
            renderValue: (row) => {
              const loading = isPending && variables?.id === row?.id;
              return (
                <Stack direction="row" gap={1}>
                  <CustomToolTip
                    title={`${
                      row?.is_read ? "تحديد كغير مقروء" : "تحديد كمقروء"
                    }`}
                  >
                    <IconButton
                      onClick={() => handleToggle(row?.id, row?.is_read)}
                      sx={{ width: "32px", height: "32px" }}
                      loading={loading}
                    >
                      <SvgColor
                        src={`/assets/images/icons/${
                          row?.is_read ? "eye-off" : "eye"
                        }.svg`}
                        color={loading ? "#fcfcfc" : "#000"}
                        width={20}
                      />
                    </IconButton>
                  </CustomToolTip>
                </Stack>
              );
            },
          },
        ]}
        rows={notificationsData?.data?.entries || []}
        isLoading={isLoading}
        hasPagination={true}
        totalPagesCount={notificationsData?.meta?.last_page}
        totalItems={notificationsData?.meta?.total}
        perPage={notificationsData?.meta?.per_page}
        page={currentPage}
        handlePageChange={setCurrentPage}
        setFiltersValue={setFilters}
        filtersValue={filters}
        filters={[
          {
            type: "date-range",
            label: "تاريخ الطلب",
            children: [
              { name: "created_at_from", label: "من" },
              { name: "created_at_to", label: "إلى" },
            ],
          },
        ]}
        hasSearch
        searchText={search}
        setSearchText={setSearch}
      />
    </div>
  );
}
