import CustomModal from "@/Components/CustomModal";
import Loader from "@/Components/Loader";
import { SvgColor } from "@/Components/SvgColor";
import { useQuery } from "@tanstack/react-query";
import { IRole } from "../../types/role.type";
import { showRoleService } from "@/services/authorization";
import EditRoleForm from "./EditRoleForm";

type Props = {
  open: {
    open: boolean;
    role?: IRole | null;
    isEditing?: boolean;
  };
  onClose: () => void;
};
export default function ShowRoleModal({ open, onClose }: Props) {
  const { data, isLoading } = useQuery<IRole>({
    queryFn: async () =>
      open?.role?.id && showRoleService({ id: open?.role?.id }),
    queryKey: ["show-role", open?.role?.id],
    enabled: !!open?.role?.id,
  });

  return (
    <CustomModal
      open={open?.open}
      onClose={onClose}
      title={"عرض دور"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
    >
      {isLoading ? (
        <Loader />
      ) : (
        <EditRoleForm role={data} editing={open?.isEditing} onClose={onClose} />
      )}
    </CustomModal>
  );
}
