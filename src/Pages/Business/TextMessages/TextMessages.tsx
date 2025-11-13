import { Box, Button, Grid, IconButton } from "@mui/material";
import { useCallback, useState } from "react";
import TextMessageModal from "./TextMessageModal";
import BreadCrumbs from "@/Components/BreadCrumbs";
import SectionTitle from "@/Components/SectionTitle";
import CustomCard from "@/Components/CustomCard";
import CustomTable from "@/Components/CustomTable/CustomTable";
import ExportAsButton from "@/Components/ExportAsButton";
import { SvgColor } from "@/Components/SvgColor";
import { useQuery } from "@tanstack/react-query";
import { getTextMessagesService } from "@/services/textMessages";

export default function TextMessages() {
  const [messageOpen, setMessageOpen] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const openMessage = useCallback((row: any) => {
    setSelectedMessage(row);
    setMessageOpen(true);
  }, []);

  const closeMessage = useCallback(() => {
    setMessageOpen(false);
    setSelectedMessage(null);
  }, []);

  // 🔹 جلب البيانات من الـ API
  const { data, isLoading } = useQuery({
    queryFn: async () => getTextMessagesService({ page: currentPage }),
    queryKey: ["get-text-messages", currentPage],
  });

  const messages = data?.text_messages || [];

  const rows =
    messages.map((item: any) => ({
      id: item.id,
      messageTitle: item.title,
      message: item.body.length > 70 ? item.body.slice(0, 70) + "..." : item.body,
      sender: item.sender_name,
      sendingDate: item.created_at?.date || "-", // "منذ ساعتين" مثلاً
      isViewable: item.actions?.is_viewable ?? false,
      fullData: item,
    })) || [];

  const workCardData = [
    {
      id: 1,
      title: "إجمالي الرسائل",
      icon: "/assets/images/icons/chat.svg",
      count: data?.counts?.total || 0,
    },
    {
      id: 2,
      title: "الرسائل المقروءة",
      icon: "/assets/images/icons/card.svg",
      count: data?.counts?.read || 0,
    },
    {
      id: 3,
      title: "الرسائل الغير المقروءة",
      icon: "/assets/images/icons/reload.svg",
      count: data?.counts?.unread || 0,
    },
  ];

  return (
    <Box>
      {/* 🔹 المودال */}
      <TextMessageModal
        open={messageOpen}
        onClose={closeMessage}
        message={selectedMessage}
      />

      {/* 🔹 البريـدكرمب */}
      <Box sx={{ mb: 4 }}>
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الأعمال", path: "/business" },
            { name: "الرسائل النصية" },
          ]}
        />
      </Box>

      {/* 🔹 العنوان */}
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

      {/* 🔹 الكروت الإحصائية */}
      <Grid container spacing={3} sx={{ m: 4, flexGrow: 1 }}>
        {workCardData.map((item) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.id}>
            <CustomCard
              count={item.count}
              title={item.title}
              icon={item.icon}
              settings
            />
          </Grid>
        ))}
      </Grid>

      {/* 🔹 الجدول */}
      <CustomTable
        title="الرسائل"
        isLoading={isLoading}
        columns={[
          { key: "messageTitle", label: "عنوان الرسالة" },
          { key: "message", label: "نص الرسالة" },
          { key: "sender", label: "اسم المُرسل" },
          { key: "sendingDate", label: "تاريخ الإرسال" },
          {
            key: "actions",
            label: "الإجراءات",
            renderValue: (row) =>
              row.isViewable ? (
                <IconButton onClick={() => openMessage(row.fullData)}>
                  <img src="/assets/images/icons/eye.svg" alt="" />
                </IconButton>
              ) : (
                <IconButton disabled>
                  <img
                    src="/assets/images/icons/eye-off.svg"
                    alt=""
                    style={{ opacity: 0.5 }}
                  />
                </IconButton>
              ),
          },
        ]}
        rows={rows}
        hasPagination
        totalPagesCount={data?.meta?.last_page || 1}
        page={currentPage}
        handlePageChange={setCurrentPage}
        hasSearch
        filters={"filters"}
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
