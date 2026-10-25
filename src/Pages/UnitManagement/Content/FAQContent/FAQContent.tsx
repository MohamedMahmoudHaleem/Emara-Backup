import CustomCard from "@/Components/CustomCard";
import CustomTable from "@/Components/CustomTable/CustomTable";
import DeleteDialogue from "@/Components/DeleteDialogue";
import SectionTitle from "@/Components/SectionTitle";
import StatusChip from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteFAQContentService,
  getFAQContentService,
} from "@/services/content/faqs";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, Button, Grid, IconButton, Stack, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { IFAQContent } from "./faqContent.type";
import CreateFAQModal from "./FAQContentForms/CreateFAQModal";
import FAQEditModal from "./FAQContentForms/FAQContentUpdate/FAQEditModal";

const faqCounts = [
  {
    key: "total",
    title: "إجمالى الأسئلة",
    icon: "/assets/images/icons/info-circle.svg",
    iconBgColor: "#EFF8FF",
    iconColor: "#175cd3 ",
  },
  {
    key: "unpublished",
    title: "الأسئلة قيد الإعداد",
    icon: "/assets/images/icons/form-draft.svg",
    iconBgColor: "#F9FAFB",
    iconColor: "#161616",
  },
  {
    key: "published",
    title: "الأسئلة المنشورة",
    icon: "/assets/images/icons/correct-circle.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
];

const shortenAnswer = (answer?: string) => {
  if (!answer) return "-";
  return answer.length > 150 ? `${answer.slice(0, 150)}...` : answer;
};

export default function FAQContent() {
  const queryClient = useQueryClient();
  const toast = useToaster();

  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, any>>();

  const [openCreateModal, setOpenCreateModal] = useState(false);

  const closeCreateModal = () => setOpenCreateModal(false);
  const openCreateFAQModal = () => setOpenCreateModal(true);

  const [openEditModal, setOpenEditModal] = useState<{
    open: boolean;
    faqContent?: IFAQContent;
    isView?: boolean;
  }>({ open: false });

  const closeEditModal = () => setOpenEditModal({ open: false });
  const openEditFAQModal = ({
    faqContent,
    isView,
  }: { faqContent?: IFAQContent; isView?: boolean } = {}) => {
    return setOpenEditModal({
      open: true,
      faqContent,
      isView,
    });
  };

  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const openDelete = (id: number) => setOpenDeleteModal(id);
  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteForm = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteFAQContentService({
          id: openDeleteModal,
        });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-faq-content"] });
      toast.success({
        title: "تم الحذف!",
        msg: "تم حذف السؤال",
      });
      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getFAQContentService({
        page: currentPage,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-faq-content", currentPage, filters],
  });

  return (
    <Box>
      <SectionTitle title="إدارة و متابعة الأسئلة الشائعة" />

      {!!data?.counts && (
        <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
          {faqCounts.map((item) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.title}>
              <CustomCard
                count={data?.counts?.[item?.key] || 0}
                title={item.title}
                icon={item.icon}
                isLoading={isLoading}
                iconColor={item?.iconColor}
                iconBgColor={item?.iconBgColor}
              />
            </Grid>
          ))}
        </Grid>
      )}

      <CreateFAQModal open={openCreateModal} onClose={closeCreateModal} />

      <FAQEditModal
        open={openEditModal?.open}
        onClose={closeEditModal}
        faqContent={openEditModal?.faqContent}
        isView={openEditModal?.isView}
        onEdit={() =>
          setOpenEditModal((prev) => ({
            ...prev,
            isView: false,
          }))
        }
      />

      <DeleteDialogue
        open={!!openDeleteModal}
        close={handleCloseDeleteModal}
        onDelete={deleteForm.mutate}
        title="حذف السؤال"
        subtitle="هل أنت متأكد من حذف هذا السؤال؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه"
      />

      <CustomTable
        title="الأسئلة"
        emptyState={{
          title: "لا توجد أسئلة حتى الآن",
          subtitle: "لم تقم بإضافة أي سؤال بعد. يُمكنك إضافة سؤال جديد من هنا",
        }}
        columns={[
          { key: "question", label: "السؤال" },
          {
            key: "answer",
            label: "الإجابة",
            renderValue: (row) => (
              <Typography>{shortenAnswer(row?.answer)}</Typography>
            ),
          },
          {
            key: "published_at.human",
            label: "تاريخ النشر",
            renderValue: (row) =>
              row?.published_at?.string &&
              new Date(row?.published_at?.string).toLocaleDateString("ar-SA"),
          },
          {
            key: "is_published",
            label: "حالة السؤال",
            renderValue: (row) => (
              <StatusChip
                status={"custom"}
                text={row?.is_published ? "منشور" : "قيد الإعداد"}
                color={row?.is_published ? "#085D3A" : "#4D5761"}
                backgroundColor={row?.is_published ? "#ECFDF3" : "#F9FAFB"}
              />
            ),
          },
          {
            key: "abilities",
            label: "الإجراءات",
            sx: { width: "1%", whiteSpace: "nowrap", minWidth: "100px" },
            renderValue: (row) => (
              <Stack direction="row" gap={1}>
                <IconButton
                  onClick={() =>
                    openEditFAQModal({
                      faqContent: row as IFAQContent,
                      isView: true,
                    })
                  }
                  sx={{ width: "32px", height: "32px" }}
                >
                  <img src="/assets/images/icons/eye.svg" />
                </IconButton>
                {row?.abilities?.update && (
                  <IconButton
                    onClick={() =>
                      openEditFAQModal({
                        faqContent: row as IFAQContent,
                      })
                    }
                    sx={{ width: "32px", height: "32px" }}
                  >
                    <img src="/assets/images/icons/edit.svg" />
                  </IconButton>
                )}
                {row?.abilities?.delete && (
                  <IconButton
                    onClick={() =>
                      typeof row?.id === "number" && openDelete(row?.id)
                    }
                    sx={{ width: "32px", height: "32px" }}
                  >
                    <SvgColor
                      src="/assets/images/icons/delete.svg"
                      color="black"
                      width={20}
                    />
                  </IconButton>
                )}
              </Stack>
            ),
          },
        ]}
        rows={data?.data || []}
        isLoading={isLoading}
        hasPagination
        totalPagesCount={data?.meta?.last_page}
        totalItems={data?.meta?.total}
        perPage={data?.meta?.per_page}
        handlePageChange={setCurrentPage}
        page={currentPage}
        filters={[
          {
            type: "date-range",
            label: "تاريخ النشر",
            children: [
              { name: "published_at_from", label: "من" },
              { name: "published_at_to", label: "إلى" },
            ],
          },
        ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
        buttons={
          <AuthorizationBoundary isElement permissions={"manager.faqs.create"}>
            <Button
              variant="contained"
              startIcon={
                <SvgColor
                  width={20}
                  src="/assets/images/icons/plus-circle.svg"
                />
              }
              onClick={openCreateFAQModal}
            >
              إضافة سؤال جديد
            </Button>
          </AuthorizationBoundary>
        }
      />
    </Box>
  );
}
