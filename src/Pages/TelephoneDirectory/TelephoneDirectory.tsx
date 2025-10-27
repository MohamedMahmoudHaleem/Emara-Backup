import { Box, Button, Grid, IconButton } from "@mui/material";
import { useCallback, useState } from "react";
import BreadCrumbs from "../../Components/BreadCrumbs";
import CustomCard from "../../Components/CustomCard";
import CustomTable from "../../Components/CustomTable/CustomTable";
import ExportAsButton from "../../Components/ExportAsButton";
import SectionTitle from "../../Components/SectionTitle";
import { SvgColor } from "../../Components/SvgColor/SvgColor";
import TelephoneDirectoryModal from "./TelephoneDirectoryModal";

const workCardData = [
  {
    id: 1,
    title: "إجمالي الموظفين",
    icon: "/assets/images/icons/users.svg",
    count: "5.0K",
  },
  {
    id: 2,
    title: "الموظفون المضافون مؤخرًا",
    icon: "/assets/images/icons/addUser.svg",
    count: 500,
  },
  {
    id: 3,
    title: "إجمالي الإدارات",
    icon: "/assets/images/icons/nav/building.svg",
    count: 50,
  },
  // {
  //   id: 3,
  //   title: "الرسائل الغير المقروءة",
  //   icon: "/assets/images/icons/reload.svg",
  //   count: 20,
  // },
  // {
  //   id: 3,
  //   title: "الرسائل الغير المقروءة",
  //   icon: "/assets/images/icons/reload.svg",
  //   count: 20,
  // },
];

export default function TelephoneDirectory() {
  const [messageOpen, setMessageOpen] = useState(false);
  const openMessage = useCallback(() => setMessageOpen(true), []);
  const closeMessage = useCallback(() => setMessageOpen(false), []);
  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <TelephoneDirectoryModal open={messageOpen} onClose={closeMessage} />
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الخدمات" },
            { name: "خدمات أخرى" },
            { name: "دليل الهاتف" },
          ]}
        />
      </Box>
      <Box>
        <SectionTitle
          title="دليل الهاتف"
          description="اعثر على أرقام التواصل مع الإدارات والزملاء داخل الإمارة"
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
      </Box>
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
      <CustomTable
        title="دليل الموظفين"
        columns={[
          { key: "employeeName", label: "اسم الموظف" },
          { key: "employeeTitle", label: "المسمى الوظيفي" },
          { key: "employeeId", label: "رقم الموظف" },
          { key: "employeePhone", label: "رقم الهاتف" },
          { key: "employeeEmail", label: "البريد الإلكتروني" },
          { key: "employeeDepartment", label: "الإدارة " },
          {
            key: "actions",
            label: "الإجراءات",
            renderValue: () => (
              <IconButton onClick={openMessage}>
                <img src="/assets/images/icons/eye.svg" alt="" />
              </IconButton>
            ),
          },
        ]}
        rows={Array.from({ length: 10 }).map(() => ({
          employeeName: "منى العتيبي",
          employeeTitle: "مدير قسم",
          employeeId: "EPD-2011-1245 ",
          employeePhone: "+9665921475699",
          employeeEmail: "Mo.AlOtaibi@gmail.com",
          employeeDepartment: "تقنية المعلومات",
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
              startIcon={
                <SvgColor
                  src="/assets/images/icons/download.svg"
                  color="#fff"
                  width={15.5}
                />
              }
            >
              تحميل كشف دليل الموظفين
            </Button>
          </>
        }
      />
    </Box>
  );
}
