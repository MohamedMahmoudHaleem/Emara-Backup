import CustomPagination from "@/Components/CustomTable/CustomPagination";
import { TableNoData } from "@/Components/CustomTable/EmptyTable";
import TableTopBar from "@/Components/CustomTable/TableTopBar";
import DeleteDialogue from "@/Components/DeleteDialogue";
import ExportButton from "@/Components/ExportButton";
import { SvgColor } from "@/Components/SvgColor";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteFolderService,
  exportFoldersService,
  getFolderChildrenService,
} from "@/services/folders";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, Button, Grid, Skeleton } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import FileCard from "./components/FileCard";
import FolderCard from "./components/FolderCard";
import { INode, TFolderTrail } from "./folder.type";
import FolderFormModal from "./FolderForm/FolderFormModal";

const PER_PAGE = 12;

// remount on folder change so the page and modals state reset
export default function FolderDetails() {
  const { folderId } = useParams();
  return <FolderContent key={folderId} folderId={folderId as string} />;
}

function FolderContent({ folderId }: { folderId: string }) {
  const queryClient = useQueryClient();
  const toast = useToaster();
  const navigate = useNavigate();
  const location = useLocation();

  const trail: TFolderTrail = location.state?.trail ?? [];
  const currentFolder = trail.at(-1);

  const [currentPage, setCurrentPage] = useState(1);

  const [formModal, setFormModal] = useState<{
    open: boolean;
    folderId?: number;
    isSubfolder?: boolean;
  }>({ open: false });

  const openEditModal = (id: number) =>
    setFormModal({ open: true, folderId: id });
  const openSubfolderModal = () =>
    setFormModal({ open: true, isSubfolder: true });
  const closeFormModal = () => setFormModal({ open: false });

  const [deleteNode, setDeleteNode] = useState<INode | null>(null);

  const closeDeleteModal = () => setDeleteNode(null);

  const deleteMutation = useMutation({
    mutationFn: async () => {
      if (deleteNode) return await deleteFolderService({ id: deleteNode.id });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-folder-children"] });
      queryClient.invalidateQueries({ queryKey: ["get-folders"] });
      toast.success({
        title: "تم الحذف!",
        msg:
          deleteNode?.type?.value === "folder"
            ? "تم حذف المجلد بنجاح"
            : "تم حذف الملف بنجاح",
      });
      closeDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getFolderChildrenService({
        id: folderId,
        page: currentPage,
        perPage: PER_PAGE,
      }),
    queryKey: ["get-folder-children", folderId, currentPage],
  });

  const nodes: INode[] = data?.data ?? [];

  const isNoData = !isLoading && !nodes.length && currentPage <= 1;

  // the folder content shares its department, as a fallback when the trail doesn't carry it
  const currentDepartmentId =
    currentFolder?.department_id ?? nodes[0]?.department_id;

  const openFolder = (folder: INode) =>
    navigate(`/unit-management/folders/${folder.id}`, {
      state: {
        trail: [
          ...trail,
          {
            id: folder.id,
            name: folder.name,
            department_id: folder.department_id,
          },
        ],
      },
    });

  const addButtons = (
    <AuthorizationBoundary isElement permissions={"forms.create"}>
      <Box sx={{ display: "flex", gap: 2 }}>
        <Button
          variant="outlined"
          startIcon={
            <SvgColor width={20} src="/assets/images/icons/plus-circle.svg" />
          }
          onClick={openSubfolderModal}
        >
          إضافة مجلد
        </Button>
        {/* TODO: wire to the upload API */}
        <Button
          variant="contained"
          startIcon={
            <SvgColor width={20} src="/assets/images/icons/plus-circle.svg" />
          }
        >
          إضافة ملف جديد
        </Button>
      </Box>
    </AuthorizationBoundary>
  );

  return (
    <Box>
      <FolderFormModal
        open={formModal.open}
        folderId={formModal.folderId}
        parentId={formModal.isSubfolder ? Number(folderId) : undefined}
        departmentId={currentDepartmentId}
        onClose={closeFormModal}
      />

      <DeleteDialogue
        open={!!deleteNode}
        close={closeDeleteModal}
        onDelete={deleteMutation.mutate}
        title={deleteNode?.type?.value === "folder" ? "حذف المجلد" : "حذف الملف"}
        subtitle={`هل أنت متأكد من حذف ${
          deleteNode?.type?.value === "folder" ? "هذا المجلد" : "هذا الملف"
        }؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه`}
      />

      <TableTopBar
        title={currentFolder?.name ?? "محتوى المجلد"}
        buttons={
          !isNoData && (
            <Box sx={{ display: "flex", gap: 2 }}>
              <ExportButton service={() => exportFoldersService()} />
              {addButtons}
            </Box>
          )
        }
      />

      {isNoData ? (
        <Box sx={{ backgroundColor: "#fff", borderRadius: "16px", my: 3 }}>
          <TableNoData
            icon="/assets/images/icons/document.svg"
            title="هذا المجلد فارغ"
            subtitle="لا توجد ملفات أو مجلدات داخل هذا المجلد بعد"
            action={addButtons}
          />
        </Box>
      ) : (
        <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
          {isLoading
            ? Array.from({ length: PER_PAGE }).map((_, index) => (
                <Grid size={{ xs: 12, md: 6, lg: 4 }} key={index}>
                  <Skeleton
                    variant="rounded"
                    height={180}
                    sx={{ borderRadius: "16px" }}
                  />
                </Grid>
              ))
            : nodes.map((node) => (
                <Grid size={{ xs: 12, md: 6, lg: 4 }} key={node.id}>
                  {node.type?.value === "folder" ? (
                    <FolderCard
                      folder={node}
                      onOpen={() => openFolder(node)}
                      onEdit={() => openEditModal(node.id)}
                      onDelete={() => setDeleteNode(node)}
                    />
                  ) : (
                    // TODO: wire view / download / share once their APIs are ready
                    <FileCard file={node} onDelete={() => setDeleteNode(node)} />
                  )}
                </Grid>
              ))}
        </Grid>
      )}

      {!!nodes.length && (
        <CustomPagination
          page={currentPage}
          totalPages={Math.max(data?.meta?.last_page ?? 1, 1)}
          totalItems={data?.meta?.total ?? nodes.length}
          itemsPerPage={data?.meta?.per_page ?? PER_PAGE}
          onPageChange={setCurrentPage}
          isLoading={isLoading}
        />
      )}
    </Box>
  );
}
