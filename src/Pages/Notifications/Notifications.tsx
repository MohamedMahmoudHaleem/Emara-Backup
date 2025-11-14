import CustomToolTip from "@/Components/CustomToolTip";
import {
  getNotificationsData,
  toggleReadStatus,
} from "@/services/notifications";
import CustomTable from "@Components/CustomTable/CustomTable";
import SectionTitle from "@Components/SectionTitle";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Box, IconButton, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

export default function Notifications() {
  const [currentPage, setCurrentPage] = useState(1);
  const queryClient = useQueryClient();
  const { data: notificationsData, isLoading } = useQuery({
    queryFn: async () =>
      getNotificationsData({
        page: currentPage,
      }),
    queryKey: ["get-getNotificationsData", currentPage],
  });
  console.log(
    "✌️ ~ Notifications ~ notificationsData:",
    notificationsData?.data
  );
  const { mutate: toggle } = useMutation({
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
            renderValue: (row) => (
              <Box sx={{ display: "flex", gap: 1 }}>
                <CustomToolTip
                  title={`${
                    row?.is_read ? "تحديد كمقروء" : "غير تحديد كغير مقروء"
                  }`}
                >
                  <IconButton
                    onClick={() => handleToggle(row?.id, row?.is_read)}
                    size="small"
                  >
                    <SvgColor
                      src={`/assets/images/icons/${
                        row?.is_read ? "eye" : "eye-off"
                      }.svg`}
                      color="#000"
                      width={20}
                    />
                  </IconButton>
                </CustomToolTip>
              </Box>
            ),
          },
        ]}
        rows={notificationsData?.data || []}
        isLoading={isLoading}
        hasPagination={true}
        totalPagesCount={notificationsData?.meta?.last_page}
        page={currentPage}
        handlePageChange={setCurrentPage}
        hasSearch
        filters={"filters"}
      />
    </div>
  );
}
