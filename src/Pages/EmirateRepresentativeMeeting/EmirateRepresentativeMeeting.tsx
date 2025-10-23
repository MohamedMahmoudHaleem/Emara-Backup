import {
  Box,
  Button,
  FormControl,
  Grid,
  IconButton,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import BreadCrumbs from "../../Components/BreadCrumbs";
import CustomCard from "../../Components/CustomCard";
import CustomTable from "../../Components/CustomTable/CustomTable";
import SectionTitle from "../../Components/SectionTitle";
import StatusChip from "../../Components/StatusChip";
import { SvgColor } from "../../Components/SvgColor/SvgColor";

const workCardData = [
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
export default function EmirateRepresentativeMeeting() {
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
              يوم الشعب لهذا الشهر | 10 أكتوبر، 2025
            </Typography>
            <Typography fontSize={14}>
              يُمكنك حجز موعد للمقابلة في هذا اليوم
            </Typography>
          </Box>
        </Box>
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
                <IconButton onClick={() => {}}>
                  <SvgColor
                    width={18}
                    src="/assets/images/icons/edit.svg"
                    color="black"
                  />
                </IconButton>
                <IconButton onClick={() => {}}>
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
            <FormControl fullWidth>
              <Select
                sx={{
                  minWidth: "fit-content",
                  backgroundColor: "#F3F4F6",
                  fontWeight: 900,
                }}
                id="residence-select"
                // value={residence}
                // onChange={handleChangeResidence}
                displayEmpty
              >
                <MenuItem value="">
                  <em
                    style={{
                      color: "black",
                      display: "flex",
                      alignItems: "center",
                      gap: ".5rem",
                    }}
                  >
                    <SvgColor
                      src="/assets/images/icons/arrow-c.svg"
                      color="black"
                    />
                    تصدير كـ
                    <SvgColor
                      src="/assets/images/icons/chevron-down.svg"
                      color="black"
                    />
                  </em>
                </MenuItem>
                <MenuItem value={10}> الخبر 1</MenuItem>
                <MenuItem value={20}> الخبر 2</MenuItem>
                <MenuItem value={30}> الخبر 3</MenuItem>
              </Select>
            </FormControl>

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
    </Box>
  );
}
