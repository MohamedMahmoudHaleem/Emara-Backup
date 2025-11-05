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
import React, { useState } from "react";
import RequestHallReservationRequestModel from "./RequestHallReservationRequestModel";

const RequestHallReservationData = [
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
type RequestHallReservationData = {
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
interface RequestHallReservationRequestData {
  id?: string;
  requestNumber?: string;
  requestDate?: string;
  status?: string;
  hallName?: string;
  reservationDate?: string;
  reservationTime?: string;
  numberOfPeople?: string;
  reservationReason?: string;
}

interface TableRowData {
  id: string;
  requestNumber: string;
  requestDate: string;
  hallName: string;
  reservationDate: string;
  reservationDateDisplay?: string;
  reservationTime: string;
  reservationTimeDisplay?: string;
  numberOfPeople: string;
  status: React.ReactElement;
  statusText: string;
}
export default function RequestHallReservation() {
  const [openRequestModal, setOpenRequestModal] = useState(false);
  const [editData, setEditData] =
    useState<RequestHallReservationRequestData | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const toast = useToaster();

  const handleCreateRequest = () => {
    setEditData(null);
    setIsEditMode(false);
    setOpenRequestModal(true);
  };

  const handleEditRequest = (data: RequestHallReservationRequestData) => {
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
      msg: "تم حذف طلب حجز القاعة.",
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
            { name: "طلب حجز قاعة" },
          ]}
        />
      </Box>
      <Box>
        <SectionTitle
          title="حجز قاعة"
          description="تقديم ومتابعة طلبات حجز قاعة"
          button={
            <Button
              variant="contained"
              startIcon={
                <SvgColor width={20} src="/assets/images/icons/plus.svg" />
              }
              onClick={handleCreateRequest}
            >
              طلب حجز قاعة{" "}
            </Button>
          }
        />
      </Box>
      <Grid container spacing={3} sx={{ m: 4, flexGrow: 1 }}>
        {RequestHallReservationData.map((item) => (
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
        title="كشف حجز القاعات"
        columns={[
          { key: "requestNumber", label: "رقم الطلب" },
          { key: "requestDate", label: "تاريخ الطلب" },
          { key: "hallName", label: "اسم القاعة" },
          {
            key: "reservationDateDisplay",
            label: "تاريخ حجز القاعة",
            renderValue: (row) => {
              const typedRow = row as unknown as TableRowData;
              return (
                typedRow.reservationDateDisplay || typedRow.reservationDate
              );
            },
          },
          {
            key: "reservationTimeDisplay",
            label: "وقت حجز القاعة",
            renderValue: (row) => {
              const typedRow = row as unknown as TableRowData;
              return (
                typedRow.reservationTimeDisplay || typedRow.reservationTime
              );
            },
          },
          { key: "numberOfPeople", label: "عدد أشخاص" },
          { key: "status", label: "حالة الطلب" },
          {
            key: "actions",
            label: "الإجراءات",
            renderValue: (row) => {
              const typedRow = row as unknown as TableRowData;
              return (
                <>
                  <IconButton
                    onClick={() => {
                      handleEditRequest({
                        id: typedRow.id,
                        requestNumber: typedRow.requestNumber,
                        requestDate: typedRow.requestDate,
                        status: typedRow.statusText,
                        hallName: typedRow.hallName,
                        reservationDate: typedRow.reservationDate,
                        reservationTime: typedRow.reservationTime,
                        numberOfPeople: typedRow.numberOfPeople,
                        reservationReason:
                          "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
                      });
                    }}
                  >
                    <SvgColor
                      width={18}
                      src="/assets/images/icons/eye.svg"
                      color="black"
                    />
                  </IconButton>
                  <IconButton
                    onClick={() => {
                      handleEditRequest({
                        id: typedRow.id,
                        requestNumber: typedRow.requestNumber,
                        requestDate: typedRow.requestDate,
                        status: typedRow.statusText,
                        hallName: typedRow.hallName,
                        reservationDate: typedRow.reservationDate,
                        reservationTime: typedRow.reservationTime,
                        numberOfPeople: typedRow.numberOfPeople,
                        reservationReason:
                          "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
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
              );
            },
          },
        ]}
        rows={[
          {
            id: "1",
            requestNumber: "4444",
            requestDate: "10 أكتوبر 2025",
            hallName: "قاعة سمو الأمير",
            reservationDate: "2025-11-28",
            reservationDateDisplay: "28 نوفمبر،202...",
            reservationTime: "09:00",
            reservationTimeDisplay: "9:00 AM",
            numberOfPeople: "400",
            status: <StatusChip status="pending" />,
            statusText: "قيد المراجعة",
          },
          {
            id: "2",
            requestNumber: "4444",
            requestDate: "04 أغسطس، 2025",
            hallName: "قاعة الوكيل",
            reservationDate: "2025-09-01",
            reservationDateDisplay: "01 سبتمبر 20...",
            reservationTime: "12:00",
            reservationTimeDisplay: "12:00 PM",
            numberOfPeople: "100",
            status: <StatusChip status="completed" />,
            statusText: "مكتمل",
          },
        ]}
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
              تحميل كشف حجز القاعات
            </Button>
          </>
        }
      />
      <RequestHallReservationRequestModel
        open={openRequestModal}
        onClose={handleCloseModal}
        data={editData}
        isEdit={isEditMode}
      />
      <DeleteDialogue
        open={openDeleteModal}
        close={handleCloseDeleteModal}
        title="حذف طلب حجز القاعة"
        subtitle="هل أنت متأكد من أنك تريد حذف هذا الطلب؟ لا يمكن التراجع عن هذا الإجراء."
        onDelete={handleConfirmDelete}
      />
    </Box>
  );
}
