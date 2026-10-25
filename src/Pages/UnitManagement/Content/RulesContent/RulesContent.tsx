import CustomCard from "@/Components/CustomCard";
import CustomTable from "@/Components/CustomTable/CustomTable";
import DeleteDialogue from "@/Components/DeleteDialogue";
import SectionTitle from "@/Components/SectionTitle";
import StatusChip from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteRulesContentService,
  getRulesContentService,
} from "@/services/content/rules";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, Button, Grid, IconButton, Stack } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { IRule } from "./rulesContent.type";
import CreateRuleModal from "./RulesContentForms/CreateRuleModal";
import RuleEditModal from "./RulesContentForms/RulesContentUpdate/RuleEditModal";

const rulesCounts = [
  {
    key: "total",
    title: "إجمالى القواعد",
    icon: "/assets/images/icons/numbered-list.svg",
    iconBgColor: "#F9FAFB",
    iconColor: "#161616",
  },
  {
    key: "unpublished",
    title: "القواعد قيد الإعداد",
    icon: "/assets/images/icons/form-draft.svg",
    iconBgColor: "#F9FAFB",
    iconColor: "#161616",
  },
  {
    key: "published",
    title: "القواعد المنشورة",
    icon: "/assets/images/icons/correct-circle.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
];

export default function RulesContent() {
  const queryClient = useQueryClient();
  const toast = useToaster();

  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, any>>();

  const [openCreateModal, setOpenCreateModal] = useState(false);

  const closeCreateModal = () => setOpenCreateModal(false);
  const openCreateRuleModal = () => setOpenCreateModal(true);

  const [openEditModal, setOpenEditModal] = useState<{
    open: boolean;
    rule?: IRule;
    isView?: boolean;
  }>({ open: false });

  const closeEditModal = () => setOpenEditModal({ open: false });
  const openEditRuleModal = ({
    rule,
    isView,
  }: { rule?: IRule; isView?: boolean } = {}) => {
    return setOpenEditModal({
      open: true,
      rule,
      isView,
    });
  };

  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const openDelete = (id: number) => setOpenDeleteModal(id);
  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteForm = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteRulesContentService({
          id: openDeleteModal,
        });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["get-rules-content"],
      });
      toast.success({
        title: "تم الحذف!",
        msg: "تم حذف القاعدة",
      });
      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getRulesContentService({
        page: currentPage,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-rules-content", currentPage, filters],
  });

  return (
    <Box>
      <SectionTitle title="إدارة ومتابعة القواعد" />

      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {rulesCounts.map((item) => (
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

      <CreateRuleModal open={openCreateModal} onClose={closeCreateModal} />

      <RuleEditModal
        open={openEditModal?.open}
        onClose={closeEditModal}
        rule={openEditModal?.rule}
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
        title="حذف القاعدة"
        subtitle="هل أنت متأكد من حذف هذه القاعدة؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه"
      />

      <CustomTable
        title="الملفات"
        emptyState={{
          title: "لا توجد قواعد حتى الآن",
          subtitle: "لم تقم بإضافة قاعدة بعد. يُمكنك إضافة قاعدة جديدة من هنا",
        }}
        columns={[
          { key: "title", label: "عنوان القاعدة" },
          { key: "description", label: "وصف القاعدة" },
          {
            key: "published_at.human",
            label: "تاريخ النشر",
            renderValue: (row) =>
              row?.published_at?.string &&
              new Date(row?.published_at?.string).toLocaleDateString("ar-SA"),
          },
          {
            key: "is_published",
            label: "حالة القاعدة",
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
                {row?.abilities?.view && (
                  <IconButton
                    onClick={() =>
                      openEditRuleModal({
                        rule: row as IRule,
                        isView: true,
                      })
                    }
                    sx={{ width: "32px", height: "32px" }}
                  >
                    <img src="/assets/images/icons/eye.svg" />
                  </IconButton>
                )}
                {row?.abilities?.update && (
                  <IconButton
                    onClick={() =>
                      openEditRuleModal({
                        rule: row as IRule,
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
          <AuthorizationBoundary
            isElement
            permissions={"manager.regulations.rules.create"}
          >
            <Button
              variant="contained"
              startIcon={
                <SvgColor
                  width={20}
                  src="/assets/images/icons/plus-circle.svg"
                />
              }
              onClick={openCreateRuleModal}
            >
              إضافة قاعدة جديدة
            </Button>
          </AuthorizationBoundary>
        }
      />
    </Box>
  );
}
