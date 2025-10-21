import { Grid, IconButton } from "@mui/material";
import CustomButton from "../../Components/CustomButton";
import CustomCard from "../../Components/CustomCard";
import CustomTable from "../../Components/CustomTable/CustomTable";
import SectionTitle from "../../Components/SectionTitle";
import { SvgColor } from "../../Components/SvgColor/SvgColor";

export default function WorkCard() {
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
        descreption="إصدار أو تجديد أو إستبدال بطاقة العمل الخاصة بك"
        button={
          <CustomButton
            variant="primary"
            startIcon={
              <SvgColor width={20} src="/assets/images/icons/plus.svg" />
            }
          >
            طلب بطاقة عمل جديد
          </CustomButton>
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
        title="كشف الراتب"
        columns={[
          { key: "name", label: "السنة" },
          { key: "desc", label: "الشهر" },
          { key: "date", label: "صافي الراتب" },
          {
            key: "actions",
            label: "الإجراءات",
            renderValue: () => (
              <IconButton onClick={() => {}}>
                <img src="/assets/images/icons/eye.svg" alt="" />
              </IconButton>
            ),
          },
        ]}
        rows={Array.from({ length: 10 }).map(() => ({
          name: "2025",
          desc: "10",
          date: "29,000",
        }))}
        hasPagination={true}
        totalPagesCount={2}
        page={1}
        hasSearch
        filters={"filters"}
        buttons={
          // <>
          //   <FormControl fullWidth>
          //     <Select
          //       id="residence-select"
          //       value={residence}
          //       onChange={handleChangeResidence}
          //       displayEmpty
          //     >
          //       <MenuItem value="">
          //         <em
          //           style={{
          //             color: "#9e9e9e",
          //             display: "flex",
          //             alignItems: "center",
          //             gap: ".5rem",
          //           }}
          //         >
          //           <img src="/assets/images/icons/arrow-c.svg" alt="" />
          //           تصدير كـ
          //         </em>
          //       </MenuItem>
          //       <MenuItem value={10}> الخبر 1</MenuItem>
          //       <MenuItem value={20}> الخبر 2</MenuItem>
          //       <MenuItem value={30}> الخبر 3</MenuItem>
          //     </Select>
          //   </FormControl>

          //   <Button
          //     sx={{ bgcolor: "#0D121C", color: "#fff", minWidth: "160px" }}
          //   >
          //     <SvgColor
          //       src="/assets/images/icons/download.svg"
          //       color="#fff"
          //       width={15.5}
          //     />
          //     تحميل كشف الراتب
          //   </Button>
          // </>
          <button>hello</button>
        }
      />
    </div>
  );
}
