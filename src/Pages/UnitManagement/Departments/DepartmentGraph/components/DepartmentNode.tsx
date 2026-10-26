import CustomToolTip from "@/Components/CustomToolTip";
import DeleteDialogue from "@/Components/DeleteDialogue";
import SettingsButton from "@/Components/SettingsButton";
import { deleteDepartmentService } from "@/services/department";
import { IUser } from "@/types/user.type";
import useHasPermission from "@/utils/hooks/useHasPermission";
import useToaster from "@/utils/hooks/useSnackbar";
import {
  Avatar,
  AvatarGroup,
  Box,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Handle, Node, Position, type NodeProps } from "@xyflow/react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { IDepartment } from "../../department.type";
import DepartmentCreateModal from "../../DepartmentForms/DepartmentCreateModal";
import DepartmentEditModal from "../../DepartmentForms/DepartmentsUpdate/DepartmentEditModal";
import { TGraphNode } from "../types/graph.types";

export default function DepartmentNode({ data }: NodeProps<Node<TGraphNode>>) {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const hasPermission = useHasPermission();
  const navigate = useNavigate();

  const { id } = useParams();
  const { department } = data;

  const [openCreateModal, setOpenCreateModal] = useState<{
    open: boolean;
    department?: IDepartment;
  }>({ open: false });

  const closeCreateModal = () => setOpenCreateModal({ open: false });
  const openCreateDepartmentModal = ({
    department,
  }: { department?: IDepartment } = {}) => {
    return setOpenCreateModal({
      open: true,
      department,
    });
  };
  const [openEditModal, setOpenEditModal] = useState<{
    open: boolean;
    department?: IDepartment;
  }>({ open: false });

  const closeEditModal = () => setOpenEditModal({ open: false });
  const openEditDepartmentModal = ({
    department,
  }: { department?: IDepartment } = {}) => {
    return setOpenEditModal({
      open: true,
      department,
    });
  };

  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const openDelete = (id: number) => setOpenDeleteModal(id);
  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteDepartment = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteDepartmentService({
          id: openDeleteModal,
        });
    },

    onSuccess: ({ id: deletedId }: any) => {
      toast.success({
        title: "تم الحذف!",
        msg: "تم حذف هذه الإدارة من الهيكل التنظيمي",
      });

      queryClient.invalidateQueries({ queryKey: ["get-departments"] });

      if (deletedId === Number(id)) return navigate(-1);

      queryClient.invalidateQueries({ queryKey: ["show-department", id] });
      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  return (
    <>
      <DepartmentCreateModal
        open={openCreateModal?.open}
        onClose={closeCreateModal}
        department={openCreateModal?.department}
        onSuccess={() => {
          if (id !== openCreateModal?.department?.id)
            queryClient.invalidateQueries({
              queryKey: ["show-department", id],
            });
        }}
      />

      <DepartmentEditModal
        open={openEditModal?.open}
        onClose={closeEditModal}
        department={openEditModal?.department}
        onSuccess={() => {
          if (id !== openEditModal?.department?.id)
            queryClient.invalidateQueries({
              queryKey: ["show-department", id],
            });
        }}
      />

      <DeleteDialogue
        open={!!openDeleteModal}
        close={handleCloseDeleteModal}
        onDelete={deleteDepartment.mutate}
        title="حذف الإدارة"
        subtitle="هل أنت متأكد من حذف هذه الإدارة؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه"
      />

      <Box
        sx={{
          width: 368,
          borderRadius: 2,
          bgcolor: "#fff",
          position: "relative",
          cursor: "default",
          p: 2,
        }}
        dir="rtl"
      >
        <Handle
          type="target"
          position={Position.Top}
          style={{ visibility: "hidden", width: 0, height: 0 }}
        />
        <Stack direction="row" justifyContent="space-between">
          <Typography
            fontWeight={700}
            color="#1F2A37"
            variant="h6"
            sx={{
              WebkitLineClamp: 1,
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "-webkit-box",
              WebkitBoxOrient: "vertical",
              wordBreak: "break-word",
              whiteSpace: "pre-line",
            }}
          >
            {department.name}
          </Typography>
          <SettingsButton
            menuItems={[
              ...(department?.abilities?.create &&
              hasPermission("authorization.roles.view_any")
                ? [
                    {
                      label: "إضافة إدارة فرعية",
                      icon: "/assets/images/icons/questionnaire/add.svg",
                      color: "#161616",
                      onClick: () =>
                        openCreateDepartmentModal({
                          department: department,
                        }),
                    },
                  ]
                : []),
              ...(department?.abilities?.update &&
              hasPermission("authorization.roles.view_any")
                ? [
                    {
                      label: "تعديل",
                      icon: "/assets/images/icons/edit.svg",
                      color: "#161616",
                      onClick: () =>
                        openEditDepartmentModal({
                          department: department,
                        }),
                    },
                  ]
                : []),
              ...(department?.abilities?.delete
                ? [
                    {
                      label: "حذف",
                      icon: "/assets/images/icons/delete.svg",
                      color: "#B42318",
                      onClick: () => openDelete(department?.id),
                      loading: deleteDepartment?.isPending,
                    },
                  ]
                : []),
            ]}
            btnSx={{
              rotate: "90deg",
              backgroundColor: "#F3F4F6",
              borderRadius: "4px",
              width: "24px",
              height: "24px",
            }}
          />
        </Stack>

        <Typography color="#1F2A37" sx={{ mt: 1, mb: 3 }}>
          {id === `${department?.id}` ? "الإدارة الرئيسية" : "الإدارة الفرعية"}
        </Typography>

        <Stack direction="row" justifyContent="space-between">
          <Manager manager={department?.manager} />
          <Manager
            manager={department?.general_manager}
            position="مدير عام الإدارة"
          />
        </Stack>

        <Divider sx={{ borderColor: "#F3F4F6", my: 2 }} />

        <Box sx={{ display: "flex" }}>
          <AvatarGroup
            max={5}
            sx={{ fontSize: "10px" }}
            slotProps={{
              surplus: {
                style: {
                  width: 32,
                  height: 32,
                  color: "#161616",
                  fontSize: "12px",
                  fontWeight: "600",
                  backgroundColor: "#F3F4F6",
                },
              },
            }}
          >
            {department?.employees?.map((employee) => (
              <CustomToolTip title={employee?.name}>
                <Avatar
                  src={employee?.avatar?.url || ""}
                  alt={employee?.name}
                  style={{ width: 32, height: 32 }}
                >
                  {employee?.name?.charAt(1)?.toUpperCase()}
                </Avatar>
              </CustomToolTip>
            ))}
          </AvatarGroup>
        </Box>

        <Handle
          type="source"
          position={Position.Bottom}
          style={{
            visibility: "hidden",
            width: 0,
            height: 0,
            marginBottom: "2px",
          }}
        />
      </Box>
    </>
  );
}

const Manager = ({
  manager,
  position,
}: {
  manager: IUser;
  position?: string;
}) => {
  return (
    <Stack direction="row" gap={1}>
      <Avatar
        src={manager?.avatar?.url || ""}
        alt={manager?.name}
        style={{ width: 32, height: 32 }}
      >
        {manager?.name?.charAt(0)?.toUpperCase()}
      </Avatar>
      <Box>
        <Typography fontWeight={700} variant="body2">
          {manager?.name}
        </Typography>
        <Typography color="#1F2A37" variant="caption">
          {position ?? "مدير الإدارة"}
        </Typography>
      </Box>
    </Stack>
  );
};
