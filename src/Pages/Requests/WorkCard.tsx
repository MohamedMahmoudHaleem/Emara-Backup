import { Button, Grid, IconButton, Box } from "@mui/material";
import CustomCard from "../../Components/CustomCard";
import CustomTable from "../../Components/CustomTable/CustomTable";
import SectionTitle from "../../Components/SectionTitle";
import { SvgColor } from "../../Components/SvgColor/SvgColor";
import { useState } from "react";
import WorkCardRequestModal from "./WorkCardRequestModal";
import DeleteDialogue from "../../Components/DeleteDialogue";
import useToaster from "../../utils/hooks/useSnackbar";
import StatusChip, { type StatusType } from "../../Components/StatusChip";

type WorkCardData = {
  id?: string;
  requestNumber?: string;
  requestDate?: string;
  status?: string;
  employeeName: string;
  jobTitle: string;
  employeeNumber: string;
  hiringDate: string;
  requestType: string;
  description: string;
  attachments?: File | null;
};

export default function WorkCard() {
  const [openRequestModal, setOpenRequestModal] = useState(false);
  const [editData, setEditData] = useState<WorkCardData | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteItemId, setDeleteItemId] = useState<string | null>(null);
  const toast = useToaster();

  const handleCreateRequest = () => {
    setEditData(null);
    setIsEditMode(false);
    setOpenRequestModal(true);
  };

  const handleEditRequest = (data: WorkCardData) => {
    setEditData(data);
    setIsEditMode(true);
    setOpenRequestModal(true);
  };

  const handleCloseModal = () => {
    setOpenRequestModal(false);
    setEditData(null);
    setIsEditMode(false);
  };

  const handleDeleteRequest = (id: string) => {
    setDeleteItemId(id);
    setOpenDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    // Static delete functionality - no integration yet
    toast.success({
      title: "تم الحذف بنجاح",
      msg: "تم حذف طلب بطاقة العمل.",
    });
    setOpenDeleteModal(false);
    setDeleteItemId(null);
  };

  const handleCloseDeleteModal = () => {
    setOpenDeleteModal(false);
    setDeleteItemId(null);
  };

  const workCardData = [
    {
      id: 1,
      title: "إجمالي الطلبات",
      icon: "/assets/images/icons/files.svg",
      count: 3,
    },
    {
      id: 1,
      title: "الطلبات قيد المراجعة",
      icon: "/assets/images/icons/reload.svg",
      count: 55,
    },
    {
      id: 1,
      title: "الطلبات المكتملة",
      icon: "/assets/images/icons/correct-circle.svg",
      count: 4,
    },
  ];
  return (
    <div>
      <SectionTitle
        title="بطاقة عمل"
        description="إصدار أو تجديد أو إستبدال بطاقة العمل الخاصة بك"
        button={
          <Button
            variant="contained"
            startIcon={
              <SvgColor width={20} src="/assets/images/icons/plus.svg" />
            }
            onClick={handleCreateRequest}
          >
            طلب بطاقة عمل جديد
          </Button>
        }
      />
      <Grid container spacing={3}>
        {workCardData.map((item) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.id}>
            <CustomCard
              count={item.count}
              title={item.title}
              icon={item.icon}
            />
          </Grid>
        ))}
      </Grid>
      <CustomTable
        title="طلبات بطاقة العمل"
        columns={[
          { key: "requestNumber", label: "رقم الطلب" },
          { key: "requestDate", label: "تاريخ الطلب" },
          { key: "employeeNumber", label: "رقم الموظف" },
          { key: "jobTitle", label: "المسمى الوظيفي" },
          { key: "requestType", label: "نوع الطلب" },
          {
            key: "status",
            label: "حالة الطلب",
            renderValue: (row) => {
              const status = row?.status as StatusType;
              return <StatusChip status={status} />;
            },
          },
          {
            key: "actions",
            label: "الإجراءات",
            renderValue: () => (
              <Box sx={{ display: "flex", gap: 1 }}>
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
                      requestType: "renew",
                      description:
                        "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
                      attachments: null,
                    })
                  }
                  size="small"
                >
                  <SvgColor
                    color="#000"
                    src="/assets/images/icons/pen.svg"
                    width={18}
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
                      requestType: "renew",
                      description:
                        "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
                      attachments: null,
                    })
                  }
                  size="small"
                >
                  <img src="/assets/images/icons/eye.svg" alt="تعديل" />
                </IconButton>
                <IconButton
                  onClick={() => handleDeleteRequest("1")}
                  size="small"
                  sx={{ color: "#F04438" }}
                >
                  <img src="/assets/images/icons/delete.svg" alt="حذف" />
                </IconButton>
              </Box>
            ),
          },
        ]}
        rows={[
          {
            id: "1",
            requestNumber: "4444",
            requestDate: "10 أكتوبر، 2025",
            employeeNumber: "EPD-2011...",
            jobTitle: "مدير قسم",
            requestType: "تجديد بطاقة عمل",
            status: "underReview",
            employeeName: "خالد الشمري",
            hiringDate: "1/08/2011",
            description: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
            attachments: null,
          },
          {
            id: "2",
            requestNumber: "4444",
            requestDate: "01 أكتوبر، 2017",
            employeeNumber: "EPD-2011...",
            jobTitle: "قائد فريق",
            requestType: "إستبدال بطاقة عمل",
            status: "rejected",
            employeeName: "أحمد العتيبي",
            hiringDate: "15/03/2015",
            description: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
            attachments: null,
          },
          {
            id: "3",
            requestNumber: "4444",
            requestDate: "10 أكتوبر، 2011",
            employeeNumber: "EPD-2011...",
            jobTitle: "موظف",
            requestType: "إصدار بطاقة عمل",
            status: "completed",
            employeeName: "محمد النعيمي",
            hiringDate: "10/10/2011",
            description: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
            attachments: null,
          },
        ]}
        hasPagination={true}
        totalPagesCount={2}
        page={1}
        hasSearch
        filters={"filters"}
        buttons={
          <>
            {/* <FormControl fullWidth>
              <Select
                id="residence-select"
                value={residence}
                onChange={handleChangeResidence}
                displayEmpty
              >
                <MenuItem value="">
                  <em
                    style={{
                      color: "#9e9e9e",
                      display: "flex",
                      alignItems: "center",
                      gap: ".5rem",
                    }}
                  >
                    <img src="/assets/images/icons/arrow-c.svg" alt="" />
                    تصدير كـ
                  </em>
                </MenuItem>
                <MenuItem value={10}> الخبر 1</MenuItem>
                <MenuItem value={20}> الخبر 2</MenuItem>
                <MenuItem value={30}> الخبر 3</MenuItem>
              </Select>
            </FormControl> */}

            <Button
              sx={{ bgcolor: "#0D121C", color: "#fff", minWidth: "160px" }}
            >
              <SvgColor
                src="/assets/images/icons/download.svg"
                color="#fff"
                width={15.5}
              />
              تحميل كشف بطاقات العمل
            </Button>
          </>
        }
      />
      <WorkCardRequestModal
        open={openRequestModal}
        onClose={handleCloseModal}
        data={editData}
        isEdit={isEditMode}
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
