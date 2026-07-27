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
import { IconButton, Stack, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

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
      <SectionTitle
        title="الإشعارات"
        description="جميع الإشعارات و التحديثات الخاصة بك"
      />

      <CustomTable
        title="كل الإشعارات"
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
          { key: "created_at.human", label: "التاريخ", nowrap: true },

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
        rows={notificationsData?.data || []}
        isLoading={isLoading}
        hasPagination={true}
        totalPagesCount={notificationsData?.meta?.last_page}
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
