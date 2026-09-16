import CustomModal from "@/Components/CustomModal";
import Loader from "@/Components/Loader";
import { SvgColor } from "@/Components/SvgColor";
import { showDepartmentService } from "@/services/department";
import { useQuery } from "@tanstack/react-query";
import { IDepartment } from "../../department.type";
import DepartmentUpdateForm from "./DepartmentUpdateForm";

type Props = {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  department?: IDepartment;
};

export default function DepartmentEditModal({
  open,
  onClose,
  department,
  onSuccess
}: Props) {
  const { data, isLoading } = useQuery({
    queryFn: () =>
      department?.id && showDepartmentService({ id: department?.id }),
    queryKey: ["show-department", department?.id],
    enabled: !!department?.id,
  });

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={`تعديل الإدارة`}
      icon={
        <SvgColor
          width={20}
          src="/assets/images/icons/manage/department.svg"
          color="#067647"
        />
      }
    >
      {isLoading ? (
        <Loader />
      ) : (
        <DepartmentUpdateForm department={data} onClose={onClose} onSuccess={onSuccess} />
      )}
    </CustomModal>
  );
}
