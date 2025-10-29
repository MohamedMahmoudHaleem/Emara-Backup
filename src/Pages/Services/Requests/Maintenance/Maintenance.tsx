import { Box, Button, Grid, IconButton } from "@mui/material";
import { useState } from "react";
import BreadCrumbs from "../../../../Components/BreadCrumbs";
import CustomCard from "../../../../Components/CustomCard";
import CustomTable from "../../../../Components/CustomTable/CustomTable";
import DeleteDialogue from "../../../../Components/DeleteDialogue";
import ExportAsButton from "../../../../Components/ExportAsButton";
import SectionTitle from "../../../../Components/SectionTitle";
import StatusChip from "../../../../Components/StatusChip";
import { SvgColor } from "../../../../Components/SvgColor/SvgColor";
import useToaster from "../../../../utils/hooks/useSnackbar";
import MaintenanceRequestModel from "./MaintenanceRequestModel";

const MaintenanceData = [
  {
    id: "1",
    title: "إجمالي الطلبات",
    icon: "/assets/images/icons/files.svg",
    count: 100,
  },
  {
    id: "1",
    title: "الطلبات قيد المراجعة",
    icon: "/assets/images/icons/reload.svg",
    count: 1,
  },
  {
    id: "1",
    title: "الطلبات المكتملة",
    icon: "/assets/images/icons/correct-circle.svg",
    count: 99,
  },
];
type MaintenanceData = {
  id: string;
  title?: string;
  status: string;
  requestNumber: string;
  requestDate: string;
  employeeName: string;
  jobTitle: string;
  employeeNumber: string;
  hiringDate: string;
  address: string;
  priority: string;
  phoneNumber: string;
  maintenanceType: string;
  description: string;

  attachments?: File | null;
};
interface MaintenanceRequestData {
  employeeName?: string;
  employeeNumber?: string;
  jobTitle?: string;
  hiringDate?: string;
  address?: string;
  phoneNumber?: string;
  maintenanceType?: string;
  priority?: string;
  description?: string;
  attachments?: File | null;
}
export default function Maintenance() {
  const [openRequestModal, setOpenRequestModal] = useState(false);
  const [editData, setEditData] = useState<MaintenanceRequestData | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const toast = useToaster();

  const handleCreateRequest = () => {
    setEditData(null);
    setIsEditMode(false);
    setOpenRequestModal(true);
  };

  const handleEditRequest = (data: MaintenanceData) => {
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
            { name: "الطلبات" },
            { name: "صيانة" },
          ]}
        />
      </Box>
      <SectionTitle
        title="طلبات الصيانة"
        description="إصدار أو تجديد أو إستبدال بطاقة العمل الخاصة بك"
        button={
          <Button
            variant="contained"
            startIcon={
              <SvgColor width={20} src="/assets/images/icons/plus.svg" />
            }
            onClick={handleCreateRequest}
          >
            طلب دعم فني جديد
          </Button>
        }
      />
      <Grid container spacing={3} sx={{ m: 4, flexGrow: 1 }}>
        {MaintenanceData.map((item) => (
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
        title="كشف طلبات الصيانة"
        columns={[
          { key: "orderNum", label: "رقم الطلب" },
          { key: "orderDate", label: "تاريخ الطلب" },
          { key: "employeeNum", label: "رقم الموظف" },
          { key: "employeeTitle", label: "المسمي الوظيفي" },
          { key: "maintenanceType", label: "نوع الصيانة" },
          { key: "importance", label: "مستوي الأهميه" },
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
                  onClick={() =>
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
                      maintenanceType: "الجهاز الشخصي",
                      priority: "عادية",
                      description:
                        "تم استبدال بطاقة العمل الخاصة بك. يجب تجديد بطاقة العمل الخاصة بك",
                      attachments: null,
                    })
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
          employeeNum: "EPD-2011-1245",
          employeeTitle: "مدير قسم",
          maintenanceType: "الجهاز الشخصي",
          attachments: null,
          importance: <StatusChip status="normal" />,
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
              تحميل كشف طلبات الصيانة
            </Button>
          </>
        }
      />
      <MaintenanceRequestModel
        open={openRequestModal}
        onClose={handleCloseModal}
        data={editData}
        isEdit={isEditMode}
      />
      <DeleteDialogue
        open={openDeleteModal}
        close={handleCloseDeleteModal}
        title="حذف طلب بطاقة الصيانة"
        subtitle="هل أنت متأكد من أنك تريد حذف هذا الطلب؟ لا يمكن التراجع عن هذا الإجراء."
        onDelete={handleConfirmDelete}
      />
    </Box>
  );
}
