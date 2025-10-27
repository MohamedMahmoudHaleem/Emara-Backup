import { Box, Button, Grid, IconButton, Typography } from "@mui/material";
import { useState } from "react";
import BreadCrumbs from "../../Components/BreadCrumbs";
import CustomCard from "../../Components/CustomCard";
import CustomTable from "../../Components/CustomTable/CustomTable";
import DeleteDialogue from "../../Components/DeleteDialogue";
import ExportAsButton from "../../Components/ExportAsButton";
import SectionTitle from "../../Components/SectionTitle";
import StatusChip from "../../Components/StatusChip";
import { SvgColor } from "../../Components/SvgColor/SvgColor";
import useToaster from "../../utils/hooks/useSnackbar";
import EmirateRepresentativeMeetingRequestModel from "./EmirateRepresentativeMeetingRequestModel";

const EmirateRepresentativeMeetingData = [
  {
    id: 1,
    title: "إجمالي الطلبات",
    icon: "/assets/images/icons/files.svg",
    count: 100,
  },
  {
    id: 1,
    title: "الطلبات قيد المراجعة",
    icon: "/assets/images/icons/reload.svg",
    count: 1,
  },
  {
    id: 1,
    title: "الطلبات المكتملة",
    icon: "/assets/images/icons/correct-circle.svg",
    count: 99,
  },
];
type EmirateRepresentativeMeetingData = {
  id: number;
  title: string;
  icon: string;
  count: number;
  employeeName?: string;
  employeeNumber?: string;
  jobTitle?: string;
  hiringDate?: string;
  address?: string;
  phoneNumber?: string;
  meetingSubject?: string;
  maintenanceType?: string;
  meetingDate?: string;
  meetingReason?: string;
};
interface EmirateRepresentativeMeetingRequestData {
  id?: "1";
  requestNumber?: string;
  employeeName?: string;
  requestDate?: string;
  status?: string;
  employeeNumber?: string;
  jobTitle?: string;
  hiringDate?: string;
  address?: string;
  phoneNumber?: string;
  meetingSubject?: string;
  maintenanceType?: string;
  meetingDate?: string;
  meetingReason?: string;
  attachments?: File | null;
}
export default function EmirateRepresentativeMeeting() {
  const [openRequestModal, setOpenRequestModal] = useState(false);
  const [editData, setEditData] =
    useState<EmirateRepresentativeMeetingRequestData | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const toast = useToaster();

  const handleCreateRequest = () => {
    setEditData(null);
    setIsEditMode(false);
    setOpenRequestModal(true);
  };

  const handleEditRequest = (data: EmirateRepresentativeMeetingRequestData) => {
    setEditData(data);
    setIsEditMode(true);
    setOpenRequestModal(true);
  };

  const handleCloseModal = () => {
    setOpenRequestModal(false);
    setEditData(null);
    setIsEditMode(false);
  };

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
      <Box sx={{ mb: 4 }}>
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الخدمات" },
            { name: "حدمات أخري" },
            { name: "لقاء وكيل الإمارة" },
          ]}
        />
      </Box>
      <Box>
        <SectionTitle
          title="لقاء وكيل الإمارة"
          description="يُمكنك معرفة اليوم المتاح هذا الشهر لإجراء لقاء مع وكيل الإمارة "
          button={
            <Button
              variant="contained"
              startIcon={
                <SvgColor width={20} src="/assets/images/icons/plus.svg" />
              }
              onClick={handleCreateRequest}
            >
              طلب موعد مقابلة
            </Button>
          }
        />
        <Box mb={3} sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Box
            sx={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              bgcolor: "#F9FAFB",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <SvgColor
              width={28}
              src="/assets/images/icons/calendar.svg"
              color="#067647"
            />
          </Box>
          <Box>
            <Typography fontWeight={700} fontSize={18} mb={1}>
              10 أكتوبر، 2025
            </Typography>
            <Typography fontSize={14}>
              يُمكنك حجز موعد للمقابلة في هذا اليوم
            </Typography>
          </Box>
        </Box>
      </Box>
      <Grid container spacing={3} sx={{ m: 4, flexGrow: 1 }}>
        {EmirateRepresentativeMeetingData.map((item) => (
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
      <CustomTable
        title="كشف الدعم الفني"
        columns={[
          { key: "orderNum", label: "رقم الطلب" },
          { key: "orderDate", label: "تاريخ الطلب" },
          { key: "employeeNum", label: "رقم الموظف" },
          { key: "employeeTitle", label: "المسمي الوظيفي" },
          { key: "meetingTopic", label: "موضوع المقابلة" },
          { key: "meetingDate", label: "موعد المقابلة" },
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
                  onClick={() => {
                    handleEditRequest({
                      id: "1",
                      requestNumber: "#4444",
                      requestDate: "10 أكتوبر،2025",
                      status: "قيد المراجعة",
                      employeeName: "خالد الشمري",
                      jobTitle: "مدير قسم",
                      employeeNumber: "EPD-2011-1245",
                      hiringDate: "1/08/2011",
                      address: "الطابق الثالث - غرفة 404 - مبنى إمارة المنطقة",
                      phoneNumber: "0123456789",
                      meetingSubject: "مناقشة مقترح تطوير بيئة العمل",
                      meetingDate: "10:00AM - 10:30AM",
                      meetingReason:
                        "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة|",
                      attachments: null,
                    });
                  }}
                >
                  <SvgColor
                    width={18}
                    src="/assets/images/icons/edit.svg"
                    color="black"
                  />
                </IconButton>
                <IconButton onClick={handleDeleteRequest}>
                  <SvgColor
                    width={18}
                    src="/assets/images/icons/delete.svg"
                    color="black"
                  />
                </IconButton>
              </>
            ),
          },
        ]}
        rows={Array.from({ length: 10 }).map(() => ({
          orderNum: "1333",
          orderDate: "10 أكتوبر 2025",
          employeeNum: "EPD-2011-1245",
          employeeTitle: "مدير قسم",
          meetingTopic: "مناقشة مقترح تطوير بيئة العمل",
          meetingDate: "10 أكتوبر 2025",
          status: <StatusChip status="completed" />,
        }))}
        hasPagination
        totalPagesCount={30}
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
              تحميل كشف طلبات المقابلات
            </Button>
          </>
        }
      />
      <EmirateRepresentativeMeetingRequestModel
        open={openRequestModal}
        onClose={handleCloseModal}
        data={editData}
        isEdit={isEditMode}
      />
      <DeleteDialogue
        open={openDeleteModal}
        close={handleCloseDeleteModal}
        title="حذف طلب الدعم الفني"
        subtitle="هل أنت متأكد من أنك تريد حذف هذا الطلب؟ لا يمكن التراجع عن هذا الإجراء."
        onDelete={handleConfirmDelete}
      />
    </Box>
  );
}
