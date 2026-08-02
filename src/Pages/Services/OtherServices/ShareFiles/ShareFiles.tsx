import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";

import CustomPagination from "@/Components/CustomTable/CustomPagination";
import TableTopBar from "@/Components/CustomTable/TableTopBar";
import SectionTitle from "@/Components/SectionTitle";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { getShareFilesService } from "@/services/shareFiles";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useDebounce from "@/utils/hooks/useDebounce";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, Button, Grid, LinearProgress, Typography } from "@mui/material";
import UploadFileModal from "./components/UploadFileModal";
import FileCard from "./FileCard";
import { type ShareFilesResponse } from "./shareFiles.types";
import CustomCard from "@/Components/CustomCard";

const filesCards = {
  total: {
    label: "إجمالي الملفات",
    icon: "/assets/images/icons/files/total.svg",
    iconColor: "#175CD3",
    iconBgColor: "#EFF8FF",
  },
  favorite: {
    label: "الملفات المُفضلة",
    icon: "/assets/images/icons/files/favorite.svg",
    iconColor: "#067647",
    iconBgColor: "#ECFDF3",
  },
  deleted: {
    label: "الملفات المحذوفة",
    icon: "/assets/images/icons/files/deleted.svg",
    iconColor: "#B42318",
    iconBgColor: "#FEF3F2",
  },
  latest: {
    label: "الملفات المرفوعة حديثًا",
    icon: "/assets/images/icons/files/latest.svg",
    iconColor: "#161616",
    iconBgColor: "#F9FAFB",
  },
};

export default function ShareFiles() {
  const [filters, setFilters] = useState<Record<string, any>>();

  const [currentPage, setCurrentPage] = useState(1);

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
        filters: formatFilters(filters),
      }),
    queryKey: ["share-files", currentPage, q, filters],
  });

  useEffect(() => {
    if (isError) {
      toast.error({
        title: "حدث خطأ غير متوقع",
        msg: "تعذر تحميل الملفات.",
      });
    }
  }, [isError, toast]);

  const files = data?.data?.entries || [];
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
      <SectionTitle title="متابعة ومشاركة الملفات داخل الإمارة" />

      <Grid container spacing={3} sx={{ pb: 4 }}>
        {Object.entries(filesCards).map(
          ([key, { icon, label, iconBgColor, iconColor }]) => (
            <Grid key={key} size={{ xs: 12, md: 6, lg: 3 }}>
              <CustomCard
                isLoading={isLoading}
                title={label}
                count={data?.data?.counts[key as keyof typeof filesCards]}
                icon={icon}
                iconBgColor={iconBgColor}
                iconColor={iconColor}
              />
            </Grid>
          ),
        )}
      </Grid>

      <Box
        sx={{
          backgroundColor: "#fff",
          borderRadius: "16px",
          p: 2,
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
          <Typography fontWeight={600} variant="h6">
            المساحة التخزينية
          </Typography>

          <LinearProgress
            variant="determinate"
            value={20}
            sx={{
              height: 50,
              mb: 1,
              mt: 2,
              borderRadius: 0,
              backgroundColor: "transparent",
              backgroundImage:
                'url("/assets/images/progress/progress-empty.svg")',
              backgroundRepeat: "repeat-x",
              backgroundSize: "21px 50px",
              backgroundPosition: "right center",

              "& .MuiLinearProgress-bar": {
                backgroundColor: "transparent",
                backgroundImage:
                  'url("/assets/images/progress/progress-filled.svg")',
                backgroundRepeat: "repeat-x",
                backgroundSize: "21px 50px",
                backgroundPosition: "right center",
              },
            }}
          />

          <Typography color="#384250">
            15.2 جيجابايت من 50 جيجابايت مستخدمة
          </Typography>
        </Box>
      </Box>

      <Box sx={{ backgroundColor: "#fff", borderRadius: "16px", p: 2 }}>
        <TableTopBar
          title="الملفات"
          hasSearch
          searchText={search}
          setSearchText={handleSearchChange}
          filters={[
            {
              type: "date-range",
              label: "تاريخ الطلب",
              children: [
                { name: "created_at_from", label: "من" },
                { name: "created_at_to", label: "إلى" },
              ],
            },
            {
              type: "text",
              label: "اسم الملف",
              name: "title",
            },
            {
              type: "checkbox",
              label: "إضافة كمفضلة",
              name: "is_favorite",
            },
          ]}
          setFiltersValue={setFilters}
          filtersValue={filters}
          buttons={
            <AuthorizationBoundary
              isElement
              permissions={"emirate_shared_files.create"}
            >
              <Button
                startIcon={<img src="/assets/images/icons/upload.svg" />}
                variant="contained"
                onClick={() => setUploadModalOpen(true)}
              >
                إضافة ملف جديد
              </Button>
            </AuthorizationBoundary>
          }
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
      </Box>

      <UploadFileModal
        open={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
      />
    </>
  );
}
