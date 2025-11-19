import BreadCrumbs from "@/Components/BreadCrumbs";
import CustomCard from "@/Components/CustomCard";
import CustomTable from "@/Components/CustomTable/CustomTable";
import ExportAsButton from "@/Components/ExportAsButton";
import SectionTitle from "@/Components/SectionTitle";
import { SvgColor } from "@/Components/SvgColor";
import { getTextMessagesService } from "@/services/textMessages";
import { Box, Button, Grid, IconButton, Typography } from "@mui/material";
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
  const [selectedMessage, setSelectedMessage] = useState<ITextMessage>();
  const [currentPage, setCurrentPage] = useState(1);

  const openMessage = useCallback((row: any) => setSelectedMessage(row), []);
  const closeMessage = useCallback(() => setSelectedMessage(undefined), []);

  const { data, isLoading } = useQuery({
    queryFn: async () => getTextMessagesService({ page: currentPage }),
    queryKey: ["get-text-messages", currentPage],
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
        button={
          <Button
            variant="contained"
            startIcon={
              <SvgColor width={20} src="/assets/images/icons/plus.svg" />
            }
          >
            طلب مورد جديد
          </Button>
        }
      />

      <Grid container spacing={3} sx={{ m: 4, flexGrow: 1 }}>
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
            renderValue: (row) => (
              <>
                {row?.actions?.is_viewable && (
                  <IconButton onClick={() => openMessage(row)}>
                    <img src={`/assets/images/icons/eye.svg`} alt="" />
                  </IconButton>
                )}
              </>
            ),
          },
        ]}
        rows={text_messages}
        hasPagination
        totalPagesCount={meta?.last_page}
        page={currentPage}
        handlePageChange={setCurrentPage}
        hasSearch
        filters={[]}
        buttons={
          <>
            <ExportAsButton />
            <Button
              sx={{
                bgcolor: "#0D121C",
                color: "#fff",
                minWidth: "fit-content",
              }}
              startIcon={
                <SvgColor
                  src="/assets/images/icons/download.svg"
                  color="#fff"
                  width={15.5}
                />
              }
            >
              تحميل كشف الموارد
            </Button>
          </>
        }
      />
    </Box>
  );
}
