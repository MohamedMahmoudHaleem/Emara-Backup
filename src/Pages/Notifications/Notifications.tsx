import { Box, IconButton } from "@mui/material";
import { useState } from "react";
import CustomTable from "../../Components/CustomTable/CustomTable";
import DeleteDialogue from "../../Components/DeleteDialogue";
import SectionTitle from "../../Components/SectionTitle";
import { SvgColor } from "../../Components/SvgColor/SvgColor";
import useToaster from "../../utils/hooks/useSnackbar";

export default function Notifications() {
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const toast = useToaster();

  const handleDeleteRequest = (id: string) => {
    setOpenDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    // Static delete functionality - no integration yet
    toast.success({
      title: "تم الحذف بنجاح",
      msg: "تم حذف طلب بطاقة العمل.",
    });
    setOpenDeleteModal(false);
  };

  const handleCloseDeleteModal = () => {
    setOpenDeleteModal(false);
  };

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
            key: "notification",
            label: "الإشعار",
            renderValue: (row) => {
              console.log(row);
              const notification = row.notification as string;
              return (
                <p
                  style={{
                    display: "-webkit-box",
                    WebkitLineClamp: 1,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {notification}
                </p>
              );
            },
          },
          { key: "date", label: "التاريخ", width: 150 },

          {
            key: "actions",
            label: "الإجراءات",
            renderValue: () => (
              <Box sx={{ display: "flex", gap: 1 }}>
                <IconButton
                  onClick={() => handleDeleteRequest("1")}
                  size="small"
                >
                  <SvgColor
                    src="/assets/images/icons/delete.svg"
                    color="#000"
                    width={20}
                  />
                </IconButton>
              </Box>
            ),
          },
        ]}
        rows={[
          {
            id: "1",
            notification: "تم رفض طلب بطاقة العمل رقم 4444",
            date: "01 أكتوبر، 2024",
          },
          {
            id: "2",
            notification: "تم قبول طلب إستبدال بطاقة عمل - أحمد العتيبي",
            date: "15 سبتمبر، 2024",
          },
          {
            id: "3",
            notification: "تم إصدار بطاقة عمل جديدة - محمد النعيمي",
            date: "10 سبتمبر، 2024",
          },
          {
            id: "4",
            notification: "طلب جديد: إصدار بطاقة عمل - سارة أحمد",
            date: "05 سبتمبر، 2024",
          },
          {
            id: "5",
            notification:
              " تم تحديث حالة طلب بطاقة العمل رقم 1234 تم تحديث حالة طلب بطاقة العمل رقم 1234  تم تحديث حالة طلب بطاقة العمل رقم 1234  تم تحديث حالة طلب بطاقة العمل رقم 1234 تم تحديث حالة طلب بطاقة العمل رقم 1234تم تحديث حالة طلب بطاقة العمل رقم 1234",
            date: "01 سبتمبر، 2024",
          },
        ]}
        hasPagination={true}
        totalPagesCount={2}
        page={1}
        hasSearch
        filters={"filters"}
      />

      <DeleteDialogue
        open={openDeleteModal}
        close={handleCloseDeleteModal}
        title="حذف طلب بطاقة عمل"
        subtitle="هل أنت متأكد من أنك تريد حذف هذا الطلب؟ لا يمكن التراجع عن هذا الإجراء."
        onDelete={handleConfirmDelete}
      />
    </div>
  );
}
