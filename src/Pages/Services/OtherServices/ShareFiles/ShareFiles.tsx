import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";

import { Box, Button, Grid, LinearProgress, Typography } from "@mui/material";
import FileCard from "./FileCard";
import { getShareFilesService } from "@/services/shareFiles";
import { type ShareFilesResponse } from "./shareFiles.types";
import UploadFileModal from "./components/UploadFileModal";
import useToaster from "@/utils/hooks/useSnackbar";
import BreadCrumbs from "@/Components/BreadCrumbs";
import SectionTitle from "@/Components/SectionTitle";
import TableTopBar from "@/Components/CustomTable/TableTopBar";
import CustomPagination from "@/Components/CustomTable/CustomPagination";
import useDebounce from "@/utils/hooks/useDebounce";

export default function ShareFiles() {
  const [currentPage, setCurrentPage] = useState(1);

  // const [search, setSearch] = useState("");
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const toast = useToaster();
  const queryClient = useQueryClient();

  const [search, setSearch] = useState<string>();
  const q = useDebounce(search);

  const { data, isLoading, isError } = useQuery<ShareFilesResponse>({
    queryFn: async () =>
      getShareFilesService({
        page: currentPage,
        q,
      }),
    queryKey: ["share-files", currentPage, q],
  });

  useEffect(() => {
    if (isError) {
      toast.error({
        title: "حدث خطأ ما",
        msg: "تعذر تحميل الملفات.",
      });
    }
  }, [isError, toast]);

  const files = data?.data ?? [];
  const meta = data?.meta;

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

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
            onClick={() => setUploadModalOpen(true)}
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

      <TableTopBar
        title="الملفات"
        hasSearch
        searchText={search}
        setSearchText={handleSearchChange}
      />

      <Grid container spacing={2}>
        {isLoading ? (
          <Grid size={{ xs: 12 }}>
            <Typography sx={{ textAlign: "center", py: 4 }}>
              جاري التحميل...
            </Typography>
          </Grid>
        ) : files.length === 0 ? (
          <Grid size={{ xs: 12 }}>
            <Typography sx={{ textAlign: "center", py: 4 }}>
              لا توجد ملفات
            </Typography>
          </Grid>
        ) : (
          files.map((file) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={file.id}>
              <FileCard
                file={file}
                onRefetch={() => {
                  queryClient.invalidateQueries({
                    queryKey: ["share-files"],
                  });
                }}
              />
            </Grid>
          ))
        )}
      </Grid>

      {meta && (
        <CustomPagination
          page={meta.current_page}
          totalPages={meta.last_page}
          totalItems={meta.total}
          itemsPerPage={meta.per_page}
          onPageChange={handlePageChange}
        />
      )}

      <UploadFileModal
        open={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
      />
    </>
  );
}
