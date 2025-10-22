import { Box, Button, Grid, LinearProgress, Typography } from "@mui/material";
import BreadCrumbs from "../../Components/BreadCrumbs";
import CustomPagination from "../../Components/CustomTable/CustomPagination";
import TableTopBar from "../../Components/CustomTable/TableTopBar";
import SectionTitle from "../../Components/SectionTitle";
import FileCard from "./FileCard";

export default function ShareFiles() {
  return (
    <>
      <BreadCrumbs
        crumbs={[
          { name: "الرئيسية", path: "/" },
          { name: "الخدمات" },
          { name: "خدمات أخرى" },
          { name: "مشاركة ملفات الإمارة" },
        ]}
      />

      <SectionTitle
        title="مشاركة ملفات الإمارة"
        description="نظام مشاركة وإدارة الملفات للإمارة"
        button={
          <Button
            startIcon={<img src="/assets/images/icons/upload.svg" />}
            variant="contained"
          >
            رفع ملف جديد
          </Button>
        }
        sx={{ my: 4 }}
      />

      <Box
        sx={{
          backgroundColor: "bg.secondary",
          borderRadius: "16px",
          p: 3,
          mb: 4,
          display: "flex",
          alignItems: "flex-start",
          gap: 1,
        }}
      >
        <Box
          sx={{
            width: "40px",
            height: "40px",
            backgroundColor: "background.paper",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
          }}
        >
          <img src="/assets/images/icons/drive.svg" alt="" />
        </Box>
        <Box width={1}>
          <Typography mb={1}>المساحة التخزينية</Typography>

          <Typography
            variant="subtitle2"
            fontWeight={400}
            color="text.secondary"
          >
            15.2 جيجابايت من 50 جيجابايت مستخدمة
          </Typography>

          <LinearProgress
            variant="determinate"
            value={50}
            sx={{ height: 8, borderRadius: "4px", mt: 2 }}
          />
        </Box>
      </Box>

      <TableTopBar title="الملفات" hasSearch filters />

      <Grid container spacing={2}>
        {Array.from({ length: 9 }).map((_, index) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={index}>
            <FileCard />
          </Grid>
        ))}
      </Grid>

      <CustomPagination
        page={1}
        totalPages={5}
        totalItems={18}
        itemsPerPage={10}
        onPageChange={() => {}}
      />
    </>
  );
}
