import {
  Box,
  Button,
  FormControl,
  Grid,
  IconButton,
  MenuItem,
  Select,
} from "@mui/material";
import { useCallback, useState } from "react";
import BreadCrumbs from "../../Components/BreadCrumbs";
import CustomCard from "../../Components/CustomCard";
import CustomTable from "../../Components/CustomTable/CustomTable";
import SectionTitle from "../../Components/SectionTitle";
import { SvgColor } from "../../Components/SvgColor/SvgColor";
import TextMessageModal from "./TextMessageModal";

const workCardData = [
  {
    id: 1,
    title: "إجمالي الرسائل",
    icon: "/assets/images/icons/chat.svg",
    count: 20,
  },
  {
    id: 2,
    title: "الرسائل المقروءة",
    icon: "/assets/images/icons/card.svg",
    count: 1,
  },
  {
    id: 3,
    title: "الرسائل الغير المقروءة",
    icon: "/assets/images/icons/reload.svg",
    count: 20,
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
export default function TextMessages() {
  const [messageOpen, setMessageOpen] = useState(false);
  const openMessage = useCallback(() => setMessageOpen(true), []);
  const closeMessage = useCallback(() => setMessageOpen(false), []);
  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <TextMessageModal open={messageOpen} onClose={closeMessage} />
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الأعمال" },
            { name: "الرسائل النصية" },
          ]}
        />
      </Box>
      <Box>
        <SectionTitle
          title="الرسائل النصية"
          description="الرسائل النصية المُستلمة "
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
        title="الرسائل"
        columns={[
          { key: "messageTitle", label: "عنوان الرسالة" },
          { key: "message", label: "نص الرسالة" },
          { key: "sender", label: "اسم المُرسل" },
          { key: "sendingDate", label: "تاريخ الإرسال" },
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
          messageTitle: "تذكير بموعد الاجتماع الشهري",
          message: "تذكير بموعد الاجتماع الشهري",
          sender: "الموارد البشرية",
          sendingDate: "10 أكتوبر، 2025",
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
              تحميل كشف الموارد
            </Button>
          </>
        }
      />
    </Box>
  );
}
