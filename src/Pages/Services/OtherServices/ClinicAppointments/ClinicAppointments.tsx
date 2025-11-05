import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import CustomTable from "@Components/CustomTable/CustomTable";
import DeleteDialogue from "@Components/DeleteDialogue";
import ExportAsButton from "@Components/ExportAsButton";
import SectionTitle from "@Components/SectionTitle";
import StatusChip from "@Components/StatusChip";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Box, Button, Grid, IconButton } from "@mui/material";
import useToaster from "@utils/hooks/useSnackbar";
import { useState } from "react";
import { ReactNode } from "react";
import ClinicAppointmentRequestModal from "./ClinicAppointmentRequestModal";

const CLINIC_STATS = [
  {
    id: 1,
    title: "إجمالي الطلبات",
    icon: "/assets/images/icons/files.svg",
    count: 30,
  },
  {
    id: 2,
    title: "الطلبات قيد المراجعة",
    icon: "/assets/images/icons/reload.svg",
    count: 1,
  },
  {
    id: 3,
    title: "الطلبات المكتملة",
    icon: "/assets/images/icons/correct-circle.svg",
    count: 29,
  },
];

interface ClinicAppointmentData {
  id: string;
  requestNumber: string;
  created_at: string;
  appointment_date: string;
  appointment_time: string;
  reason?: string;
  status: string;
}

interface ClinicRow {
  id: string;
  created_at: string;
  appointment_date: string;
  appointment_time: string;
  status: ReactNode;
}

export default function ClinicAppointments() {
  const [openRequestModal, setOpenRequestModal] = useState(false);
  const [openViewModal, setOpenViewModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [editData, setEditData] = useState<ClinicAppointmentData | null>(null);
  const [viewData, setViewData] = useState<ClinicAppointmentData | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const toast = useToaster();

  const handleCreateRequest = () => {
    setEditData(null);
    setIsEditMode(false);
    setOpenRequestModal(true);
  };

  const handleEditRequest = (data: ClinicAppointmentData) => {
    setEditData(data);
    setIsEditMode(true);
    setOpenRequestModal(true);
  };

  const handleViewRequest = (data: ClinicAppointmentData) => {
    setViewData(data);
    setOpenViewModal(true);
  };

  const handleCloseModal = () => {
    setOpenRequestModal(false);
    setEditData(null);
    setIsEditMode(false);
  };

  const handleCloseViewModal = () => {
    setOpenViewModal(false);
    setViewData(null);
  };

  const handleDeleteRequest = () => setOpenDeleteModal(true);
  const handleConfirmDelete = () => {
    toast.success({ title: "تم الحذف بنجاح", msg: "تم حذف طلب حجز الموعد." });
    setOpenDeleteModal(false);
  };
  const handleCloseDeleteModal = () => setOpenDeleteModal(false);

  // Sample data with full details
  const sampleData: ClinicAppointmentData[] = Array.from({ length: 10 }).map(
    (_, i) => ({
      id: `44${40 + i}`,
      requestNumber: `#44${40 + i}`,
      created_at: "10 أكتوبر 2025",
      appointment_date: "2025-11-28",
      appointment_time: "09:00",
      reason: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
      status: i === 0 ? "قيد المراجعة" : "مكتمل",
    })
  );

  const rows: ClinicRow[] = sampleData.map((item) => ({
    id: item.requestNumber,
    created_at: item.created_at,
    appointment_date: "28 نوفمبر 2025",
    appointment_time: "9:00 AM",
    status:
      item.status === "قيد المراجعة" ? (
        <StatusChip status="pending" />
      ) : (
        <StatusChip status="completed" />
      ),
  }));

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الخدمات" },
            { name: "حدمات أخري" },
            { name: "عيادة الإمارة" },
          ]}
        />
      </Box>

      <Box>
        <SectionTitle
          title="عيادة الإمارة"
          description="تقديم ومتابعة طلبات حجز موعد عيادة الإمارة"
          button={
            <Button
              variant="contained"
              startIcon={
                <SvgColor width={20} src="/assets/images/icons/plus.svg" />
              }
              onClick={handleCreateRequest}
            >
              طلب حجز موعد
            </Button>
          }
        />
      </Box>

      <Grid container spacing={3} sx={{ m: 4, flexGrow: 1 }}>
        {CLINIC_STATS.map((item) => (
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
        title="كشف طلبات حجز موعد"
        columns={[
          { key: "id", label: "رقم الطلب" },
          { key: "created_at", label: "تاريخ الطلب" },
          { key: "appointment_date", label: "تاريخ حجز الموعد" },
          { key: "appointment_time", label: "وقت حجز الموعد" },
          { key: "status", label: "حالة الطلب" },
          {
            key: "actions",
            label: "الإجراءات",
            renderValue: (_row: Record<string, unknown>, index?: number) => {
              const fullData = sampleData[index || 0];
              return (
                <>
                  <IconButton onClick={() => handleViewRequest(fullData)}>
                    <SvgColor
                      width={18}
                      src="/assets/images/icons/eye.svg"
                      color="black"
                    />
                  </IconButton>
                  <IconButton onClick={() => handleEditRequest(fullData)}>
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
                      color="#F04438"
                    />
                  </IconButton>
                </>
              );
            },
          },
        ]}
        rows={rows}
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
              تحميل كشف طلبات حجز موعد
            </Button>
          </>
        }
      />

      <ClinicAppointmentRequestModal
        open={openRequestModal}
        onClose={handleCloseModal}
        data={editData}
        isEdit={isEditMode}
      />

      <ClinicAppointmentRequestModal
        open={openViewModal}
        onClose={handleCloseViewModal}
        data={viewData}
        isEdit={false}
        isViewOnly
      />

      <DeleteDialogue
        open={openDeleteModal}
        close={handleCloseDeleteModal}
        title="حذف طلب حجز موعد"
        subtitle="هل أنت متأكد من حذف هذا الطلب؟ لا يمكن التراجع عن هذا الإجراء."
        onDelete={handleConfirmDelete}
      />
    </Box>
  );
}
