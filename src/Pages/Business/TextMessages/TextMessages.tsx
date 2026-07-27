import BreadCrumbs from "@/Components/BreadCrumbs";
import CustomCard from "@/Components/CustomCard";
import CustomTable from "@/Components/CustomTable/CustomTable";
import ExportButton from "@/Components/ExportButton";
import SectionTitle from "@/Components/SectionTitle";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  exportTextMessagesDetailsService,
  getTextMessagesService,
} from "@/services/textMessages";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useDebounce from "@/utils/hooks/useDebounce";
import { Box, Grid, IconButton, Stack, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import TextMessageModal from "./TextMessageModal";
import { ITextMessage } from "./message.type";

const messagesCount = {
  total: {
    title: "إجمالي الرسائل",
    icon: "/assets/images/icons/chat.svg",
  },
  read: {
    title: "الرسائل المقروءة",
    icon: "/assets/images/icons/card.svg",
  },
  unread: {
    title: "الرسائل الغير المقروءة",
    icon: "/assets/images/icons/reload.svg",
  },
};

export default function TextMessages() {
  const [filters, setFilters] = useState<Record<string, any>>();

  const [search, setSearch] = useState<string>();
  const q = useDebounce(search);
  const [selectedMessage, setSelectedMessage] = useState<ITextMessage>();
  const [currentPage, setCurrentPage] = useState(1);

  const openMessage = useCallback((row: any) => setSelectedMessage(row), []);
  const closeMessage = useCallback(() => setSelectedMessage(undefined), []);

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getTextMessagesService({
        page: currentPage,
        q,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-text-messages", currentPage, q, filters],
  });

  const { counts, text_messages, meta } = data || {};

  return (
    <Box>
      <TextMessageModal
        open={!!selectedMessage}
        onClose={closeMessage}
        message={selectedMessage}
      />

      <Box sx={{ mb: 4 }}>
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الأعمال", path: "/business" },
            { name: "الرسائل النصية" },
          ]}
        />
      </Box>

      <SectionTitle
        title="الرسائل النصية"
        description="الرسائل النصية المُستلمة"
      />

      <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
        {Object.entries(messagesCount).map(([key, item]) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={key}>
            <CustomCard
              count={counts?.[key]}
              title={item.title}
              icon={item.icon}
            />
          </Grid>
        ))}
      </Grid>

      <CustomTable
        filters={[
          {
            type: "date-range",
            label: "تاريخ الإرسال",
            children: [
              { name: "created_at_from", label: "من" },
              { name: "created_at_to", label: "إلى" },
            ],
          },

          {
            name: "title",
            label: "  عنوان الرسالة",
            type: "text",
          },
          {
            name: "sender_name",
            label: "اسم المرسل",
            type: "text",
          },
        ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
        searchText={search}
        setSearchText={setSearch}
        title="الرسائل"
        isLoading={isLoading}
        columns={[
          { key: "title", label: "عنوان الرسالة" },
          {
            key: "body",
            label: "نص الرسالة",
            renderValue: (row) => (
              <Typography
                sx={{
                  WebkitLineClamp: 1,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "-webkit-box",
                  WebkitBoxOrient: "vertical",
                  wordBreak: "break-word",
                  whiteSpace: "pre-line",
                }}
              >
                {row.body}
              </Typography>
            ),
          },
          { key: "sender_name", label: "اسم المُرسل" },
          { key: "created_at.date", label: "تاريخ الإرسال" },
          {
            key: "actions",
            label: "الإجراءات",
            sx: { width: "1%", whiteSpace: "nowrap", minWidth: "100px" },
            renderValue: (row) => (
              <Stack direction="row" gap={1}>
                {row?.actions?.is_viewable && (
                  <IconButton
                    onClick={() => openMessage(row)}
                    sx={{ width: "32px", height: "32px" }}
                  >
                    <img src={`/assets/images/icons/eye.svg`} alt="" />
                  </IconButton>
                )}
              </Stack>
            ),
          },
        ]}
        rows={text_messages}
        hasPagination
        totalPagesCount={meta?.last_page}
        page={currentPage}
        handlePageChange={setCurrentPage}
        hasSearch
        buttons={
          <AuthorizationBoundary isElement permissions={"text_messages.export"}>
            <ExportButton service={exportTextMessagesDetailsService} />
          </AuthorizationBoundary>
        }
      />
    </Box>
  );
}
