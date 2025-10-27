import { Box, Button, IconButton } from "@mui/material";
import { useState } from "react";
import CustomTable from "../../../../Components/CustomTable/CustomTable";
import DeleteDialogue from "../../../../Components/DeleteDialogue";
import ExportAsButton from "../../../../Components/ExportAsButton";
import SectionTitle from "../../../../Components/SectionTitle";
import StatusChip from "../../../../Components/StatusChip";
import { SvgColor } from "../../../../Components/SvgColor";
import useToaster from "../../../../utils/hooks/useSnackbar";

// type InquiriesRequestData = {
//   id: string;
//   title: string;
//   description: string;
//   status: string;
//   date: string;
// };
// type InquiriesData = {
//   id?: number;
//   orderNum?: string;
//   orderDate?: string;
//   inquiriesType?: string;
//   status?: string;
// };
export default function Inquiries() {
  // const [openRequestModal, setOpenRequestModal] = useState(false);
  // const [editData, setEditData] = useState<ComplainRequestData | null>(null);
  // const [isEditMode, setIsEditMode] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const toast = useToaster();

  // const handleCreateRequest = () => {
  //   setEditData(null);
  //   setIsEditMode(false);
  //   setOpenRequestModal(true);
  // };

  // const handleEditRequest = (data:InquiriesData) => {
  //   setEditData(data);
  //   setIsEditMode(true);
  //   setOpenRequestModal(true);
  // };

  // const handleCloseModal = () => {
  //   setOpenRequestModal(false);
  //   setEditData(null);
  //   setIsEditMode(false);
  // };

  const handleDeleteRequest = () => {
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
    <Box>
      <SectionTitle
        title="تقديم اقتراح أو مبادرة"
        description="يُمكنك مشاركة أفكارك ومبادراتك لتطوير بيئة العمل"
        button={
          <Button
            variant="contained"
            startIcon={
              <SvgColor width={20} src="/assets/images/icons/plus.svg" />
            }
            onClick={() => {}}
          >
            طلب اقتراح جديد
          </Button>
        }
      />
      <CustomTable
        title="طلبات الإقتراحات"
        columns={[
          { key: "orderNum", label: "رقم الطلب" },
          { key: "orderDate", label: "تاريخ الطلب" },
          { key: "inquiriesType", label: "نوع الاقتراح" },
          { key: "status", label: "حالة الطلب" },
          {
            key: "actions",
            label: "الإجراءات",
            renderValue: () => (
              <>
                <IconButton onClick={() => {}}>
                  <SvgColor
                    width={18}
                    src="/assets/images/icons/eye.svg"
                    color="black"
                  />
                </IconButton>
                <IconButton
                  onClick={
                    () => ({})
                    // handleEditRequest({
                    //   id: "1",
                    //   requestNumber: "#4444",
                    //   requestDate: "10 أكتوبر،2025",
                    //   inquiriesTitle: "إنشاء منصة موحدة لجميع الخدمات الإلكترونية ",
                    //   inquiriesType: "تطوير تقني",
                    //   status: "قيد المراجعة",
                    //   description:
                    //     "تم استبدال بطاقة العمل الخاصة بك. يجب تجديد بطاقة العمل الخاصة بك",
                    //   attachments: null,
                    // })
                  }
                >
                  <SvgColor
                    width={18}
                    src="/assets/images/icons/edit.svg"
                    color="black"
                  />
                </IconButton>
                <IconButton onClick={() => handleDeleteRequest()}>
                  <SvgColor
                    width={18}
                    src="/assets/images/icons/delete.svg"
                    color="#F04438"
                  />
                </IconButton>
              </>
            ),
          },
        ]}
        rows={Array.from({ length: 10 }).map(() => ({
          orderNum: "1333",
          orderDate: "10 أكتوبر 2025",
          inquiriesType: "الموارد البشرية",
          attachments: null,
          importance: <StatusChip status="urgent" />,
          status: <StatusChip status="underReview" />,
        }))}
        hasPagination
        totalPagesCount={2}
        page={1}
        filters={"filters"}
        hasSearch
        buttons={
          <>
            <ExportAsButton />
            <Button
              sx={{
                bgcolor: "#0D121C",
                color: "#fff",
                minWidth: "fit-content",
              }}
            >
              <SvgColor
                src="/assets/images/icons/download.svg"
                color="#fff"
                width={15.5}
              />
              تحميل كشف طلبات الإقتراحات
            </Button>
            <DeleteDialogue
              open={openDeleteModal}
              close={handleCloseDeleteModal}
              title="حذف طلب المقترح"
              subtitle="هل أنت متأكد من أنك تريد حذف هذا الطلب؟ لا يمكن التراجع عن هذا الإجراء."
              onDelete={handleConfirmDelete}
            />
          </>
        }
      />
    </Box>
  );
}
