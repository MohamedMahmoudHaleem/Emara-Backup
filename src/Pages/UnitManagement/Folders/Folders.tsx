import CustomPagination from "@/Components/CustomTable/CustomPagination";
import {
  EmptyStateContent,
  TableNoData,
} from "@/Components/CustomTable/EmptyTable";
import TableTopBar from "@/Components/CustomTable/TableTopBar";
import DeleteDialogue from "@/Components/DeleteDialogue";
import { SvgColor } from "@/Components/SvgColor";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { getDepartmentsService } from "@/services/department";
import { deleteNodeService, getFoldersService } from "@/services/folders";
import { formatFilters } from "@/utils/helpers/formatFilters";
import { getErrorMessage } from "@/utils/helpers/getErrorMessage";
import useDebounce from "@/utils/hooks/useDebounce";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, Button, Grid, Skeleton } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FolderCard from "./components/FolderCard";
import { INode } from "./folder.type";
import FolderFormModal from "./FolderForm/FolderFormModal";
import ShareNodeModal from "./ShareForm/ShareNodeModal";

const PER_PAGE = 9;

export default function Folders() {
  const queryClient = useQueryClient();
  const toast = useToaster();
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, any>>();
  const [search, setSearch] = useState<string>("");
  const q = useDebounce(search);

  const [formModal, setFormModal] = useState<{
    open: boolean;
    folderId?: number;
  }>({ open: false });

  const openCreateModal = () => setFormModal({ open: true });
  const openEditModal = (folderId: number) =>
    setFormModal({ open: true, folderId });
  const closeFormModal = () => setFormModal({ open: false });

  const [shareFolder, setShareFolder] = useState<INode | null>(null);

  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const openDelete = (id: number) => setOpenDeleteModal(id);
  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteFolder = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteNodeService({ id: openDeleteModal });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-folders"] });
      toast.success({
        title: "تم الحذف!",
        msg: "تم حذف المجلد بنجاح",
      });
      handleCloseDeleteModal();
    },
    onError: (err) => {
      toast.error({ msg: getErrorMessage(err) });
    },
  });

  const { data, isLoading, error } = useQuery({
    queryFn: async () =>
      getFoldersService({
        page: currentPage,
        perPage: PER_PAGE,
        filters: { ...formatFilters(filters), q: q?.trim() || undefined },
      }),
    queryKey: ["get-folders", currentPage, q, filters],
    // show errors like a 403 right away
    retry: false,
  });

  const folders: INode[] = data?.data ?? [];

  const isFiltered =
    !!q?.trim() ||
    Object.values(filters ?? {}).some(
      (value) => value !== undefined && value !== null && value !== "",
    );
  const isNoData =
    !isLoading && !error && !folders.length && currentPage <= 1 && !isFiltered;

  const addButton = (
    <AuthorizationBoundary isElement permissions={"file_nodes.create"}>
      <Button
        variant="contained"
        startIcon={
          <SvgColor width={20} src="/assets/images/icons/plus-circle.svg" />
        }
        onClick={openCreateModal}
      >
        إضافة مجلد جديد
      </Button>
    </AuthorizationBoundary>
  );

  return (
    <Box>
      <FolderFormModal
        open={formModal.open}
        folderId={formModal.folderId}
        onClose={closeFormModal}
      />

      <ShareNodeModal
        open={!!shareFolder}
        onClose={() => setShareFolder(null)}
        node={shareFolder}
      />

      <DeleteDialogue
        open={!!openDeleteModal}
        close={handleCloseDeleteModal}
        onDelete={deleteFolder.mutate}
        title="حذف المجلد"
        subtitle="هل أنت متأكد من حذف هذا المجلد؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه"
      />

      <TableTopBar
        title="إدارة ومتابعة الملفات"
        hasSearch={!isNoData}
        searchText={search}
        setSearchText={setSearch}
        filters={
          isNoData
            ? undefined
            : [
                {
                  type: "async-select",
                  label: "الإدارة",
                  name: "department_id",
                  getOptionLabel: (option: any) => option.name,
                  getOptionKey: (option: any) => option.id,
                  service: getDepartmentsService,
                },
              ]
        }
        setFiltersValue={setFilters}
        filtersValue={filters}
        handlePageChange={setCurrentPage}
        buttons={
          !isNoData &&
          !error && <Box sx={{ display: "flex", gap: 2 }}>{addButton}</Box>
        }
      />

      {error ? (
        <Box sx={{ backgroundColor: "#fff", borderRadius: "16px", my: 3 }}>
          <TableNoData
            icon="/assets/images/icons/lock.svg"
            title="تعذر عرض المجلدات"
            subtitle={getErrorMessage(error)}
          />
        </Box>
      ) : isNoData ? (
        <Box sx={{ backgroundColor: "#fff", borderRadius: "16px", my: 3 }}>
          <TableNoData
            icon="/assets/images/icons/folder.svg"
            title="لا توجد مجلدات حتى الآن"
            subtitle="لم تقم بإضافة أي مجلد بعد. يُمكنك إضافة مجلد جديد من هنا"
            action={addButton}
          />
        </Box>
      ) : (
        <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
          {isLoading ? (
            Array.from({ length: PER_PAGE }).map((_, index) => (
              <Grid size={{ xs: 12, md: 6, lg: 4 }} key={index}>
                <Skeleton
                  variant="rounded"
                  height={180}
                  sx={{ borderRadius: "16px" }}
                />
              </Grid>
            ))
          ) : folders.length ? (
            folders.map((folder) => (
              <Grid size={{ xs: 12, md: 6, lg: 4 }} key={folder.id}>
                <FolderCard
                  folder={folder}
                  onOpen={() =>
                    navigate(`${folder.id}`, {
                      state: {
                        trail: [
                          {
                            id: folder.id,
                            name: folder.name,
                            department_id: folder.department_id,
                          },
                        ],
                      },
                    })
                  }
                  onEdit={() => openEditModal(folder.id)}
                  onShare={() => setShareFolder(folder)}
                  onDelete={() => openDelete(folder.id)}
                />
              </Grid>
            ))
          ) : (
            <Grid
              size={{ xs: 12 }}
              sx={{ backgroundColor: "#fff", borderRadius: "16px", py: 15 }}
            >
              <EmptyStateContent
                icon="/assets/images/icons/table/search-failed.svg"
                title="لا توجد نتائج"
                subtitle="عذرًا!، لم يتم العثور على أي نتائج تطابق بحثك"
              />
            </Grid>
          )}
        </Grid>
      )}

      {!!folders.length && (
        <CustomPagination
          page={currentPage}
          totalPages={Math.max(data?.meta?.last_page ?? 1, 1)}
          totalItems={data?.meta?.total ?? folders.length}
          itemsPerPage={data?.meta?.per_page ?? PER_PAGE}
          onPageChange={setCurrentPage}
          isLoading={isLoading}
        />
      )}
    </Box>
  );
}
